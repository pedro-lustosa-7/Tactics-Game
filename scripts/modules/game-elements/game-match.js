// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const GameMatch = function ( config = {} ) {
  // Iniciação de propriedades
  GameMatch.init( this );

  // Identificadores
  var { name, decks } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( decks?.odd && decks?.even );
    m.oAssert( [ decks.odd, decks.even ].every( deck => deck instanceof m.MainDeck ) );
    m.oAssert( [ decks.odd, decks.even ].every( deck => deck.owner instanceof m.GameUser ) );
  }

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || this.name;

  /// Jogadores
  Object.assign( this.players, {
    odd: new m.GamePlayer( { parity: 'odd', user: decks.odd.owner } ),
    even: new m.GamePlayer( { parity: 'even', user: decks.even.owner } )
  } );

  /// Baralhos

  //// Geração
  Object.assign( this.decks, {
    odd: new m.MainDeck( { name: decks.odd.name, displayName: decks.odd.displayName, owner: this.players.odd } ),
    even: new m.MainDeck( { name: decks.even.name, displayName: decks.even.displayName, owner: this.players.even } )
  } );

  //// Iteração por paridades
  for( let parity of [ 'odd', 'even' ] ) {
    // Adição de cartas ao baralho do jogo
    this.decks[ parity ].add( decks[ parity ].cards.map( card => card.copy() ), true );

    // Atualização dos dados sobre partidas
    decks[ parity ].matches.total++, decks[ parity ].matches.unfinished++;

    // Captura dos dados sobre baralho
    for( let key of [ 'createdDate', 'modifiedDate', 'matches' ] ) this.decks[ parity ][ key ] = decks[ parity ][ key ];

    // Para caso baralho alvo tenha um coadjuvante
    if( decks[ parity ].sideDeck ) {
      // Geração do baralho coadjuvante
      let sideDeck = new m.SideDeck( { name: decks[ parity ].sideDeck.name, mainDeck: this.decks[ parity ] } );

      // Adição das cartas do baralho coadjuvante
      sideDeck.add( decks[ parity ].sideDeck.cards.map( card => card.copy() ), true );
    }
  }

  /// Ambientes

  //// Campo
  this.environments.field = new m.Field( {
    owners: { odd: this.players.odd, even: this.players.even }
  } );

  //// Róis
  for( let parity of [ 'odd', 'even' ] ) this.environments.pools[ parity ] = new m.Pool( { owner: this.players[ parity ] } );

  // Eventos

  /// Relacionados ao controle de ações
  actionManagementEvents: {
    // Adição de ações
    for( let flowEvent of [ 'setupTurn', 'combatPeriod', 'redeploymentPeriod' ] )
      m.events.flowChangeStart[ flowEvent ].add( this, this.flow.setActions, { context: this.flow } );

    // Remoção de ações
    for( let flowEvent of [ 'setupTurn', 'combatPeriod', 'redeploymentPeriod' ] )
      m.events.flowChangeEnd[ flowEvent ].add( this, this.flow.unsetActions, { context: this.flow } );

    // Limpeza de informações relativas a ações
    for( let flowEvent of [ 'step', 'combatPeriod', 'redeploymentPeriod' ] )
      m.events.flowChangeStart[ flowEvent ].add( this, this.flow.clearActionData, { context: this.flow } );
  }

  /// Específicos à fase da batalha
  battleEvents: {
    // Geração dos símbolos dos entes nos baralhos principais
    m.events.flowChangeEnd.battlePhase.add( this, this.buildBeingSymbols );
  }

  /// Específicos ao pré-combate
  preCombatEvents: {
    // Restauração de estatísticas de entes no campo
    m.events.flowChangeEnd.preCombatBreakPeriod.add( this, this.flow.restoreFieldBeingStats, { context: this.flow } );

    // Aplicação do efeito da característica 'inbredVoth', de gnomos
    m.events.flowChangeEnd.preCombatBreakPeriod.add( this, m.Gnome.triggerInbredVoth, { context: m.Gnome } );

    // Adição dos pontos de destino intransitivos pré-definidos
    m.events.flowChangeEnd.preCombatBreakPeriod.add( this, this.players.addDefaultFatePoints, { context: this.players } );

    // Aplicação dos posicionamentos de ajuste
    m.events.flowChangeEnd.preCombatBreakPeriod.add( this, this.environments.field.applyAdjustmentPlacements, { context: this.environments.field } );
  }

  /// Específicos ao combate
  combatEvents: {
    // Controle do texto suspenso sobre estado de preparo de entes
    m.events.flowChangeStart.combatPeriod.add( this, this.flow.controlBeingHoverTexts, { context: this.flow } );
  }

  /// Específicos à remobilização
  redeploymentEvents: {
    // Configura cada novo período da remobilização para que se conforme com característica 'adaptiveTactics', de humanos
    m.events.flowChangeEnd.redeploymentPeriod.add( this, m.Human.setupAdaptiveTactics, { context: m.Human } );
  }

  /// Ao início ou fim de um turno da batalha
  battleTurnEvents: {
    // Limpeza dos pontos de destino
    for( let flowEvent of [ 'round', 'battleTurn' ] )
      m.events.flowChangeEnd[ flowEvent ].add( this, this.players.clearFatePoints, { context: this.players } );
  }

  /// Relacionados ao controle do fluxo
  flowManagementEvents: {
    // Ajuste aos nomes de jogadas vinculadas a jogadores
    for( let flowEvent of [ 'setupTurn', 'redeploymentPeriod' ] )
      m.events.flowChangeEnd[ flowEvent ].add( this, this.flow.adjustPlayerMoveNames, { context: this.flow } );

    // Aplicação de condições para o fim da etapa atual
    for( let flowEvent of [ 'turn', 'postCombatBreakPeriod' ] )
      m.events.flowChangeStart[ flowEvent ].add( this, this.flow.applyStepEndConditions, { context: this.flow } );

    // Abertura de jogadas, e preparo dos entes
    m.events.flowChangeEnd.parity.add( this, this.flow.openMoves, { context: this.flow } );

    // Despreparo dos entes, e definição de entes adiantados
    m.events.flowChangeStart.combatPeriod.add( this, this.flow.resetReadiness, { context: this.flow } );

    // Avanço do fluxo
    m.events.flowChangeEnd.parity.add( this, this.flow.advance, { context: this.flow } );

    // Controle do jogador atual
    m.events.flowChangeEnd.parity.add( this, this.players.controlCurrent, { context: this.players } );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Partida atual
  GameMatch.current = null;

  // Iniciação de propriedades
  GameMatch.init = function ( match ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( match instanceof GameMatch );

    // Atribuição de propriedades iniciais

    /// Nome
    match.name = 'game-match';

    /// Jogadores
    match.players = {};

    /// Baralhos
    match.decks = {};

    /// Ambientes
    match.environments = {};

    /// Fluxo
    match.flow = {};

    /// Indica se partida está no modo 'hotseat'
    match.isHotseat = true;

    /// Inicia uma partida
    match.begin = function () {
      // Não executa função caso rodada da partida já esteja ativa
      if( this.flow.round.isActive ) return false;

      // Caso exista uma partida atual que seja diferente desta, encerra-a
      if( GameMatch.current && GameMatch.current != this ) GameMatch.current.end();

      // Define esta partida como a atual
      GameMatch.current = this;

      // Define jogador atual como o igual ao usuário atual
      m.GamePlayer.current = Object.values( this.players ).find( player => player.user == m.GameUser.current );

      // Dispõe ambientes
      this.environments.arrange();

      // Configura baralhos
      this.decks.config();

      // Dispõe baralhos
      this.decks.arrange();

      // Configura ambientes
      this.environments.config();

      // Inicia rodada
      this.flow.round.start();

      // Eventos

      /// Para controlar avanço do fluxo
      window.addEventListener( 'keydown', this.flow.controlProgress );

      // Retorna partida
      return this;
    }

    /// Encerra uma partida
    match.end = function () {
      // Não executa função caso esta partida não seja a atual
      if( GameMatch.current != this ) return false;

      // Encerra rodada
      this.flow.round.end();

      // Limpa baralhos
      this.decks.clear();

      // Desconfigura baralhos
      this.decks.unconfig();

      // Desconfigura ambientes
      this.environments.unconfig();

      // Remove eventos 'keydown'
      for( let handler of [ this.flow.controlProgress ] ) window.removeEventListener( 'keydown', handler );

      // Nulifica jogador e partida atual
      GameMatch.current = m.GamePlayer.current = null;

      // Retorna partida
      return this;
    }

    /// Gera símbolos dos entes nos baralhos principais
    match.buildBeingSymbols = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio alvo
      if( eventData.method != 'start' ) return false;

      // Gera símbolos dos entes nos baralhos principais dos jogadores
      for( let parity of [ 'odd', 'even' ] ) this.decks[ parity ].cards.beings.forEach( being => being.body.buildSymbol() );
    }

    // Configura uma ficha convocada na partida
    match.configToken = function ( eventData = {} ) {
      // Identificadores
      var { flow: matchFlow } = this,
          { summon: token, eventCategory, eventType } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( token.isToken );
        m.oAssert( eventCategory == 'summon-change' && eventType == 'summon-in' );
      }

      // Gera símbolo da ficha
      token.body.buildSymbol();

      // Caso período atual não seja o do combate ou o da remobilização, encerra função
      if( ![ m.CombatPeriod, m.RedeploymentPeriod ].some( constructor => matchFlow.period instanceof constructor ) ) return;

      // Define ações da ficha
      matchFlow.setActions( { stage: matchFlow.period, targetCards: [ token ] } );

      // Caso período atual não seja o do combate, encerra função
      if( !( matchFlow.period instanceof m.CombatPeriod ) ) return;

      // Para configurar jogada da ficha
      setupMove: {
        // Identificadores
        let ownerParity = token.summoner.deck.owner.parity,
            flowSegments = matchFlow.period.children.flatMap( block => block.children ),
            segmentNumber = token.content.stats.attributes.current.initiative,
            moveSegment = matchFlow.period.getChild( 'block-2' ).getChild( `segment-${ segmentNumber }` ),
            moveParity = moveSegment.getChild( `${ ownerParity }-parity` ),
            [ moveSegmentIndex, currentSegmentIndex ] = [ flowSegments.indexOf( moveSegment ), flowSegments.indexOf( matchFlow.segment ) ],
            [ moveParityIndex, currentParityIndex ] = [ moveSegment.children.indexOf( moveParity ), moveSegment.children.indexOf( matchFlow.parity ) ];

        // Gera jogada para a ficha, e a adiciona ao palco do fluxo atual
        let move = new m.FlowMove( { parent: moveParity, source: token } ).add();

        // Para caso segmento de preparo da ficha já tenha se passado ou seja o atual
        if( moveSegmentIndex < currentSegmentIndex || moveSegmentIndex == currentSegmentIndex && moveParityIndex <= currentParityIndex ) {
          // Abre jogada da ficha
          move.isOpen = true;

          // Prepara ficha
          token.readiness.change( 'prepared' );
        }
      }
    }

    // Atribuição de propriedades de 'players'
    let players = match.players;

    /// Ímpar
    players.odd = undefined;

    /// Par
    players.even = undefined;

    /// Controla jogador atual da partida
    players.controlCurrent = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio alvo
      if( eventData.method != 'start' ) return false;

      // Para partidas em 'hotseat', define jogador atual como o cuja paridade corresponder com a do estágio atual
      if( match.isHotseat ) m.GamePlayer.current = this[ eventData.stage.parity ];
    }

    /// Adiciona pontos de destino intransitivos pré-definidos
    players.addDefaultFatePoints = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio alvo
      if( eventData.method != 'start' ) return false;

      // Concede a jogadores pontos de destino intransitivos
      for( let parity of [ 'odd', 'even' ] ) this[ parity ].fatePoints.increase( 2 );
    }

    /// Limpa pontos de destino
    players.clearFatePoints = function ( eventData = {} ) {
      // Identificadores
      var { eventType } = eventData;

      // Apenas executa função ao fim do estágio alvo
      if( eventData.method != 'end' ) return false;

      // Zera pontos de destino de jogadores
      for( let parity of [ 'odd', 'even' ] )
        this[ parity ].fatePoints.decrease( eventType == 'round' ? this[ parity ].fatePoints.max : this[ parity ].fatePoints.current.intransitive );
    }

    // Atribuição de propriedades de 'decks'
    let decks = match.decks;

    /// Ímpar
    decks.odd = undefined;

    /// Par
    decks.even = undefined;

    /// Configura cartas de baralhos
    decks.config = function ( parities = [ 'odd', 'even' ] ) {
      // Itera por paridades
      for( let parity of parities ) {
        // Captura baralhos do jogador alvo
        let playerGameDeck = this[ parity ],
            playerDecks = [ playerGameDeck ].concat( playerGameDeck.sideDeck || [] );

        // Itera por baralhos do jogador alvo
        for( let deck of playerDecks ) {
          // Itera por cartas do baralho alvo
          for( let card of deck.cards ) {
            // Adiciona evento para atualizar arranjos de atividade do baralho do jogo em função de mudança de atividade da carta
            m.events.cardActivityEnd.any.add( card, playerGameDeck.updateActivityLists, { context: playerGameDeck } );

            // Adiciona evento para atualizar arranjo de uso do baralho do jogo em função de mudança de uso da carta
            m.events.cardUseEnd.useInOut.add( card, playerGameDeck.updateUseList, { context: playerGameDeck } );

            // Adiciona evento para, na barra de informações, atualizar seção de dados do baralho segundo mudanças de atividade
            m.events.cardActivityEnd.any.add( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

            // Adiciona evento para, na barra de informações, atualizar seção de dados do baralho segundo mudanças de uso
            m.events.cardUseEnd.useInOut.add( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

            // Adiciona evento para atualizar estilo de casa de uma carta conforme atividade desta
            m.events.cardActivityEnd.any.add( card, m.CardSlot.updateSlotStyle, { context: m.CardSlot } );

            // Adiciona evento para atualizar estilo de casa de uma carta conforme uso desta
            if( !( card instanceof m.Being ) ) m.events.cardUseEnd.useInOut.add( card, m.CardSlot.updateSlotStyle, { context: m.CardSlot } );

            // Adiciona evento para configurar fichas convocadas
            m.events.summonChangeEnd.summonIn.add( card, match.configToken, { context: match } );
          }
        }
      }
    }

    /// Dispõe baralhos em seus róis
    decks.arrange = function ( parities = [ 'odd', 'even' ] ) {
      // Itera por paridades
      for( let parity of parities ) {
        // Captura baralhos do jogador alvo
        let playerGameDeck = this[ parity ],
            playerDecks = [ playerGameDeck ].concat( playerGameDeck.sideDeck || [] );

        // Itera por baralhos do jogador alvo
        for( let deck of playerDecks ) {
          // Itera por cartas do baralho alvo
          for( let card of deck.cards ) {
            // Coloca carta em seu respectivo ambiente
            match.environments.pools[ parity ].put( card );

            // Suspende cartas no baralho principal
            if( deck instanceof m.MainDeck ) card.inactivate( 'suspended' );
          }
        }
      }
    }

    /// Desconfigura cartas de baralhos
    decks.unconfig = function ( parities = [ 'odd', 'even' ] ) {
      // Itera por paridades
      for( let parity of parities ) {
        // Captura baralhos do jogador alvo
        let playerGameDeck = this[ parity ],
            playerDecks = [ playerGameDeck ].concat( playerGameDeck.sideDeck || [] );

        // Itera por baralhos do jogador alvo
        for( let deck of playerDecks ) {
          // Itera por cartas do baralho alvo
          for( let card of deck.cards ) {
            // Remove evento para atualizar arranjos de atividade do baralho do jogo em função de mudança de atividade da carta
            m.events.cardActivityEnd.any.remove( card, playerGameDeck.updateActivityLists, { context: playerGameDeck } );

            // Remove evento para atualizar arranjo de uso do baralho do jogo em função de mudança de uso da carta
            m.events.cardUseEnd.useInOut.remove( card, playerGameDeck.updateUseList, { context: playerGameDeck } );

            // Remove evento para, na barra de informações, atualizar seção de dados do baralho segundo mudanças de atividade
            m.events.cardActivityEnd.any.remove( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

            // Remove evento para, na barra de informações, atualizar seção de dados do baralho segundo mudanças de uso
            m.events.cardUseEnd.useInOut.remove( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

            // Remove evento para atualizar estilo de casa de uma carta conforme atividade desta
            m.events.cardActivityEnd.any.remove( card, m.CardSlot.updateSlotStyle, { context: m.CardSlot } );

            // Remove evento para atualizar estilo de casa de uma carta conforme uso desta
            if( !( card instanceof m.Being ) ) m.events.cardUseEnd.useInOut.remove( card, m.CardSlot.updateSlotStyle, { context: m.CardSlot } );

            // Remove evento para configurar fichas convocadas
            m.events.summonChangeEnd.summonIn.remove( card, match.configToken, { context: match } );
          }
        }
      }
    }

    /// Remove dos ambientes da partida todas as cartas de baralhos
    decks.clear = function ( parities = [ 'odd', 'even' ] ) {
      // Remoção das cartas do campo
      match.environments.field.clear( ...parities );

      // Remoção das cartas dos róis
      for( let parity of parities ) match.environments.pools[ parity ].clear();
    }

    /// Retorna todas as cartas em baralhos, e suas fichas
    decks.getAllCards = function ( config = {} ) {
      // Identificadores
      var cardsArray = [];

      // Validação
      if( m.app.isInDevelopment )
        m.oAssert( Object.keys( config ).every( key => [ 'skipOdd', 'skipEven', 'skipAssets', 'skipTokens', 'skipSideDeck' ].includes( key ) ) );

      // Adiciona cartas da paridade alvo ao arranjo de cartas, se desejado
      for( let parity of [ 'odd', 'even' ] )
        if( !config[ 'skip' + parity[ 0 ].toUpperCase() + parity.slice( 1 ) ] )
          cardsArray = cardsArray.concat( this[ parity ].cards, config.skipSideDeck || !this[ parity ].sideDeck ? [] : this[ parity ].sideDeck.cards );

      // Adiciona fichas ao arranjo de cartas, se desejado
      if( !config.skipTokens ) cardsArray = cardsArray.concat( cardsArray.flatMap( card => card.summons ?? [] ) );

      // Filtra ativos do arranjo de cartas, se desejado
      if( config.skipAssets ) cardsArray = cardsArray.filter( card => card instanceof m.Being );

      // Retorna arranjo de cartas
      return cardsArray;
    }

    // Atribuição de propriedades de 'environments'
    let environments = match.environments;

    /// Campo
    environments.field = undefined;

    /// Róis
    environments.pools = {};

    /// Configura ambientes da partida
    environments.config = function () {
      // Identificadores
      var fieldSlots = [ ...this.field.grids.odd.slots, ...this.field.divider.slots, ...this.field.grids.even.slots ],
          engagementZones = this.field.divider.slots;

      // Itera por casas do campo
      for( let slot of fieldSlots ) {
        // Adiciona evento de verificação de disponibilidade de ação 'Expelir'
        m.events.attachabilityChangeEnd.attachment.add( slot, m.ActionExpel.checkAvailability, { context: m.ActionExpel } );
      }

      // Itera por zonas de engajamento
      for( let engagementZone of engagementZones ) {
        // Identificadores
        let adjacentGridSlots = engagementZone.getAdjacentGridSlots();

        // Adiciona eventos para verificações de disponibilidade de ações em função de mudanças de ocupantes na zona de engajamento alvo
        for( let action of [ m.ActionEngage, m.ActionDisengage, m.ActionChannel, m.ActionRetreat ] )
          m.events.fieldSlotCardChangeEnd.any.add( engagementZone, action.checkAvailability, { context: action } );

        // Para casas da grade do campo adjacentes à zona de engajamento alvo, adiciona verificação para 'Desengajar'
        adjacentGridSlots.forEach(
          slot => m.events.fieldSlotCardChangeEnd.any.add( slot, m.ActionDisengage.checkAvailability, { context: m.ActionDisengage } )
        );
      }
    }

    /// Dispõe na tela atual ambientes da partida
    environments.arrange = function () {
      // Identificadores
      var { infoBar } = m.GameScreen.current,
          { field, pools } = environments;

      // Inseri ambientes na tela
      m.GameScreen.current.addChild( field, pools.odd, pools.even );

      // Posiciona ambientes na tela

      /// Campo
      field.position.set(
        m.app.pixi.screen.width * .5 - field.width * .5, infoBar.height + ( m.app.pixi.screen.height - infoBar.height ) * .5 - field.height * .5
      );

      /// Rol ímpar
      pools.odd.position.set(
        0, infoBar.height + ( m.app.pixi.screen.height - infoBar.height ) * .5 - pools.odd.height * .5
      );

      /// Rol par
      pools.even.position.set(
        m.app.pixi.screen.width - pools.even.width, infoBar.height + ( m.app.pixi.screen.height - infoBar.height ) * .5 - pools.even.height * .5
      );
    }

    /// Desconfigura ambientes da partida
    environments.unconfig = function () {
      // Identificadores
      var fieldSlots = [ ...this.field.grids.odd.slots, ...this.field.divider.slots, ...this.field.grids.even.slots ],
          engagementZones = this.field.divider.slots;

      // Itera por casas do campo
      for( let slot of fieldSlots ) {
        // Remove evento de verificação de disponibilidade de ação 'Expelir'
        m.events.attachabilityChangeEnd.attachment.remove( slot, m.ActionExpel.checkAvailability, { context: m.ActionExpel } );
      }

      // Itera por zonas de engajamento
      for( let engagementZone of engagementZones ) {
        // Identificadores
        let adjacentGridSlots = engagementZone.getAdjacentGridSlots();

        // Remove eventos para verificações de disponibilidade de ações em função de mudanças de ocupantes na zona de engajamento alvo
        for( let action of [ m.ActionEngage, m.ActionDisengage, m.ActionChannel, m.ActionRetreat ] )
          m.events.fieldSlotCardChangeEnd.any.remove( engagementZone, action.checkAvailability, { context: action } );

        // Para casas da grade do campo adjacentes à zona de engajamento alvo, remove verificação para 'Desengajar'
        adjacentGridSlots.forEach(
          slot => m.events.fieldSlotCardChangeEnd.any.remove( slot, m.ActionDisengage.checkAvailability, { context: m.ActionDisengage } )
        );
      }
    }

    // Atribuição de propriedades de 'environments.pools'
    let pools = environments.pools;

    /// Ímpar
    pools.odd = undefined;

    /// Par
    pools.even = undefined;

    // Atribuição de propriedades de 'flow'
    let flow = match.flow;

    /// Rodada da partida
    flow.round = new m.FlowRound();

    /// Lista de jogadas no palco do fluxo atual
    flow.moves = [];

    /// Indica se existe alguma operação programada para avançar o fluxo
    flow.advanceTimeout = null;

    /// Cronômetro para o avanço padrão do fluxo
    flow.moveTimer = 0;

    /// Indica se fluxo está suspenso
    flow.isSuspended = false;

    /// Atribui a cartas ações possíveis segundo palco do fluxo atual
    flow.setActions = function ( eventData = {} ) {
      // Quando chamada via evento, apenas executa função ao início do estágio alvo
      if( eventData.method && eventData.method != 'start' ) return false;

      // Identificadores
      var { players: matchPlayers, decks: matchDecks, environments: matchEnvironments } = match,
          targetStage = eventData.stage instanceof m.SetupTurn ? eventData.stage.getParentStage( m.FlowStep ) : eventData.stage,
          targetCards = eventData.targetCards ?? ( function () {
            // Identificadores
            var isToSkipAssets = targetStage.name != 'arrangement-step',
                isToSkipTokens = [ 'arrangement-step', 'deployment-step', 'allocation-step' ].includes( targetStage.name ),
                isToSkipSideDeck = targetStage.name != 'arrangement-step';

            // Captura cartas a terem ações configuradas
            return matchDecks.getAllCards( { skipAssets: isToSkipAssets, skipTokens: isToSkipTokens, skipSideDeck: isToSkipSideDeck } );
          } )();

      // Validação
      if( m.app.isInDevelopment )
        m.oAssert( [ 'arrangement-step', 'deployment-step', 'allocation-step', 'combat-period', 'redeployment-period' ].includes( targetStage.name ) );

      // Identifica estágio alvo, e executa função lhe atinente
      switch( targetStage.name ) {
        case 'arrangement-step':
          return setArrangementStepActions.call( this );
        case 'deployment-step':
          return setDeploymentStepActions.call( this );
        case 'allocation-step':
          return setAllocationStepActions.call( this );
        case 'combat-period':
          return setCombatPeriodActions.call( this );
        case 'redeployment-period':
          return setRedeploymentPeriodActions.call( this );
      }

      // Gera ações da etapa do arranjo
      function setArrangementStepActions() {
        // Itera por cartas a se conceder ações
        for( let card of targetCards ) {
          // Filtra comandantes
          if( card.content.stats.command ) continue;

          // Controle de 'trocar'
          swapControl: {
            // Executa controle da ação 'Trocar'
            m.ActionSwap.controlAvailability( { eventTarget: card } );

           // Adiciona evento para o controle da disponibilidade de ação 'Trocar'
           m.events.deckChangeEnd.any.add( card, m.ActionSwap.controlAvailability, { context: m.ActionSwap } );
          }
        }
      }

      // Gera ações da etapa da mobilização
      function setDeploymentStepActions() {
        // Itera por cartas a se conceder ações
        for( let card of targetCards ) {
          // Caso turno da mobilização seja o primeiro, filtra todos os entes que não comandantes
          if( !( this.turn instanceof m.SetupTurn ) && !card.content.stats.command ) continue;

          // Controle de 'mobilizar'
          deployControl: {
            // Executa controle da ação 'Mobilizar'
            m.ActionDeploy.controlAvailability( { eventTarget: card } );

           // Adiciona evento para o controle da disponibilidade de ação 'Mobilizar'
           m.events.cardActivityEnd.any.add( card, m.ActionDeploy.controlAvailability, { context: m.ActionDeploy } );
          }

          // Controle de 'convocar'
          summonControl: {
            // Caso carta alvo não seja um humanoide, encerra bloco
            if( !( card instanceof m.Humanoid ) ) break summonControl;

            // Executa controle da ação 'Convocar'
            m.ActionSummon.controlAvailability( { eventTarget: card } );

            // Adiciona eventos para o controle da disponibilidade de ação 'Mobilizar'

            /// De mudança de atividade
            m.events.cardActivityEnd.any.add( card, m.ActionSummon.controlAvailability, { context: m.ActionSummon } );

            /// De mudança de uso
            m.events.cardUseEnd.useInOut.add( card, m.ActionSummon.controlAvailability, { context: m.ActionSummon } );
          }

          // Controle de 'posicionar'
          relocateControl: {
            // Caso carta alvo não seja um metadílio, encerra bloco
            if( !( card instanceof m.Halfling ) ) break relocateControl;

            // Executa controle da ação 'Posicionar'
            m.ActionRelocate.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Posicionar'
            m.events.cardActivityEnd.any.add( card, m.ActionRelocate.controlAvailability, { context: m.ActionRelocate } );
          }
        }
      }

      // Gera ações da etapa da alocação
      function setAllocationStepActions() {
        // Itera por cartas a se conceder ações
        for( let card of targetCards ) {
          // Controle de 'equipar'
          equipControl: {
            // Caso carta alvo não seja um humanoide, encerra bloco
            if( !( card instanceof m.Humanoid ) ) break equipControl;

            // Caso baralho de carta não tenha equipamentos, encerra bloco
            if( !matchDecks[ card.deck.owner.parity ].cards.items.length ) break equipControl;

            // Executa controle da ação 'Equipar'
            m.ActionEquip.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Equipar'
            m.events.cardActivityEnd.any.add( card, m.ActionEquip.controlAvailability, { context: m.ActionEquip } );
          }

          // Controle de 'manejar'
          handleControl: {
            // Caso carta alvo não seja um humanoide, encerra bloco
            if( !( card instanceof m.Humanoid ) ) break handleControl;

            // Executa controle da ação 'Manejar'
            m.ActionHandle.controlAvailability( { eventTarget: card } );

            // Adiciona eventos para o controle da disponibilidade de ação 'Manejar'

            /// De mudança de atividade
            m.events.cardActivityEnd.any.add( card, m.ActionHandle.controlAvailability, { context: m.ActionHandle } );

            /// De mudança de equipamento
            m.events.cardContentEnd.item.add( card, m.ActionHandle.controlAvailability, { context: m.ActionHandle } );
          }

          // Controle de 'canalizar'
          channelControl: {
            // Caso carta alvo não seja um canalizador, encerra bloco
            if( !card.content.stats.combativeness.channeling ) break channelControl;

            // Caso baralho de carta não tenha magias persistentes, encerra bloco
            if( !matchDecks[ card.deck.owner.parity ].cards.spells.some( card => card.content.typeset.duration == 'persistent' ) ) break channelControl;

            // Executa controle da ação 'Canalizar'
            m.ActionChannel.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Canalizar'
            m.events.cardActivityEnd.any.add( card, m.ActionChannel.controlAvailability, { context: m.ActionChannel } );
          }
        }
      }

      // Gera ações do período do combate
      function setCombatPeriodActions() {
        // Adiciona evento para controlar ações da carta alvo em função de sua disponibilidade
        for( let card of targetCards ) m.events.beingReadinessEnd.any.add( card, this.controlCombatActions, { context: this } );
      }

      // Gera ações do período da remobilização
      function setRedeploymentPeriodActions() {
        // Itera por cartas a se conceder ações
        for( let card of targetCards ) {
          // Filtra cartas em zonas de engajamento
          if( card.slot instanceof m.EngagementZone ) continue;

          // Filtra cartas incontroláveis
          if( card.isUncontrollable ) continue;

          // Filtra ogros, segundo a característica 'stubbornTactics'
          if( card instanceof m.Ogre && !m.Ogre.validateRedeploymentActions( card ) ) continue;

          // Controle de 'posicionar'
          relocateControl: {
            // Executa controle da ação 'Posicionar'
            m.ActionRelocate.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Posicionar'
            m.events.cardActivityEnd.any.add( card, m.ActionRelocate.controlAvailability, { context: m.ActionRelocate } );
          }

          // Controle de 'desconvocar'
          unsummonControl: {
            // Caso carta alvo não seja uma ficha, encerra bloco
            if( !card.isToken ) break unsummonControl;

            // Executa controle da ação 'Desconvocar'
            m.ActionUnsummon.controlAvailability( { eventTarget: card } );
          }

          // Encerra definição de ações para fichas
          if( card.isToken ) continue;

          // Controle de 'mobilizar'
          deployControl: {
            // Executa controle da ação 'Mobilizar'
            m.ActionDeploy.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Mobilizar'
            m.events.cardActivityEnd.any.add( card, m.ActionDeploy.controlAvailability, { context: m.ActionDeploy } );
          }

          // Controle de 'recuar'
          retreatControl: {
            // Caso carta alvo seja um comandante, encerra bloco
            if( card.content.stats.command ) break retreatControl;

            // Executa controle da ação 'Recuar'
            m.ActionRetreat.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Recuar'
            m.events.cardActivityEnd.any.add( card, m.ActionRetreat.controlAvailability, { context: m.ActionRetreat } );
          }

          // Encerra definição de ações para não humanoides
          if( !( card instanceof m.Humanoid ) ) continue;

          // Controle de 'manejar'
          handleControl: {
            // Executa controle da ação 'Manejar'
            m.ActionHandle.controlAvailability( { eventTarget: card } );

            // Adiciona eventos para o controle da disponibilidade de ação 'Manejar'

            /// De mudança de atividade
            m.events.cardActivityEnd.any.add( card, m.ActionHandle.controlAvailability, { context: m.ActionHandle } );

            /// De mudança de equipamento
            m.events.cardContentEnd.item.add( card, m.ActionHandle.controlAvailability, { context: m.ActionHandle } );
          }

          // Encerra definição de ações para cartas cujo baralho não tenha equipamentos
          if( !matchDecks[ card.deck.owner.parity ].cards.items.length ) continue;

          // Controle de 'equipar'
          equipControl: {
            // Executa controle da ação 'Equipar'
            m.ActionEquip.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Equipar'
            m.events.cardActivityEnd.any.add( card, m.ActionEquip.controlAvailability, { context: m.ActionEquip } );
          }

          // Controle de 'desequipar'
          unequipControl: {
            // Executa controle da ação 'Desequipar'
            m.ActionUnequip.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Desequipar'
            m.events.cardContentEnd.item.add( card, m.ActionUnequip.controlAvailability, { context: m.ActionUnequip } );
          }

          // Controle de 'transferir'
          transferControl: {
            // Executa controle da ação 'Transferir'
            m.ActionTransfer.controlAvailability( { eventTarget: card } );

            // Adiciona evento para o controle da disponibilidade de ação 'Transferir'
            m.events.cardContentEnd.item.add( card, m.ActionTransfer.controlAvailability, { context: m.ActionTransfer } );
          }

          // Controle de 'convocar'
          summonControl: {
            // Executa controle da ação 'Convocar'
            m.ActionSummon.controlAvailability( { eventTarget: card } );

            // Adiciona eventos para o controle da disponibilidade de ação 'Convocar'

            /// De mudança de atividade
            m.events.cardActivityEnd.any.add( card, m.ActionSummon.controlAvailability, { context: m.ActionSummon } );

            /// De mudança de uso
            m.events.cardUseEnd.useInOut.add( card, m.ActionSummon.controlAvailability, { context: m.ActionSummon } );
          }

          // Controle de 'absorver'
          absorbControl: {
            // Executa controle da ação 'Absorver'
            m.ActionAbsorb.controlAvailability( { eventTarget: card } );

            // Adiciona eventos para o controle da disponibilidade de ação 'Absorver'

            /// De mudança de atividade
            m.events.cardActivityEnd.any.add( card, m.ActionAbsorb.controlAvailability, { context: m.ActionAbsorb } );

            /// De mudança de uso
            m.events.cardUseEnd.useInOut.add( card, m.ActionAbsorb.controlAvailability, { context: m.ActionAbsorb } );

            /// De entrada em casa do campo
            m.events.fieldSlotCardChangeEnd.enter.add( card, m.ActionAbsorb.controlAvailability, { context: m.ActionAbsorb } );
          }
        }
      }
    }

    /// Remove de cartas ações possíveis com a saída de seu palco do fluxo
    flow.unsetActions = function ( eventData = {} ) {
      // Quando chamada via evento, apenas executa função ao fim do estágio alvo
      if( eventData.method && eventData.method != 'end' ) return false;

      // Identificadores
      var { players: matchPlayers, decks: matchDecks, environments: matchEnvironments } = match,
          targetStage = eventData.stage instanceof m.SetupTurn ? eventData.stage.getParentStage( m.FlowStep ) : eventData.stage,
          targetCards = eventData.targetCards ?? ( function () {
            // Identificadores
            var isToSkipAssets = targetStage.name != 'arrangement-step',
                isToSkipTokens = [ 'arrangement-step', 'deployment-step', 'allocation-step' ].includes( targetStage.name ),
                isToSkipSideDeck = targetStage.name != 'arrangement-step';

            // Captura cartas a terem ações configuradas
            return matchDecks.getAllCards( { skipAssets: isToSkipAssets, skipTokens: isToSkipTokens, skipSideDeck: isToSkipSideDeck } );
          } )();

      // Validação
      if( m.app.isInDevelopment )
        m.oAssert( [ 'arrangement-step', 'deployment-step', 'allocation-step', 'combat-period', 'redeployment-period' ].includes( targetStage.name ) );

      // Identifica estágio alvo, e executa função lhe atinente
      switch( targetStage.name ) {
        case 'arrangement-step':
          return unsetArrangementStepActions.call( this );
        case 'deployment-step':
          return unsetDeploymentStepActions.call( this );
        case 'allocation-step':
          return unsetAllocationStepActions.call( this );
        case 'combat-period':
          return unsetCombatPeriodActions.call( this );
        case 'redeployment-period':
          return unsetRedeploymentPeriodActions.call( this );
      }

      // Remove ações da etapa do arranjo
      function unsetArrangementStepActions() {
        // Itera por cartas a se remover ações
        for( let card of targetCards ) {
          // Remove ações da carta alvo
          while( card.actions.length ) card.actions.shift();

          // Quando existente, remove evento para o controle da disponibilidade de ação 'Trocar'
          m.events.deckChangeEnd.any.remove( card, m.ActionSwap.controlAvailability, { context: m.ActionSwap } );
        }
      }

      // Remove ações da etapa da mobilização
      function unsetDeploymentStepActions() {
        // Itera por cartas a se remover ações
        for( let card of targetCards ) {
          // Remove ações da carta alvo
          while( card.actions.length ) card.actions.shift();

          // Quando existentes, remove eventos de atividade para o controle de ações
          for( let action of [ m.ActionDeploy, m.ActionSummon, m.ActionRelocate ] )
            m.events.cardActivityEnd.any.remove( card, action.controlAvailability, { context: action } );

          // Quando existentes, remove eventos de uso para o controle de ações
          for( let action of [ m.ActionSummon ] )
            m.events.cardUseEnd.useInOut.remove( card, action.controlAvailability, { context: action } );
        }
      }

      // Remove ações da etapa da alocação
      function unsetAllocationStepActions() {
        // Itera por cartas a se remover ações
        for( let card of targetCards ) {
          // Remove ações da carta alvo
          while( card.actions.length ) card.actions.shift();

          // Quando existentes, remove eventos de atividade para o controle de ações
          for( let action of [ m.ActionEquip, m.ActionHandle, m.ActionChannel ] )
            m.events.cardActivityEnd.any.remove( card, action.controlAvailability, { context: action } );

          // Quando existentes, remove eventos de mudança de equipamentos para o controle de ações
          for( let action of [ m.ActionHandle ] )
            m.events.cardContentEnd.item.remove( card, action.controlAvailability, { context: action } );
        }
      }

      // Remove ações do período do combate
      function unsetCombatPeriodActions() {
        // Remove evento para controlar ações da carta alvo em função de sua disponibilidade
        for( let card of targetCards ) m.events.beingReadinessEnd.any.remove( card, this.controlCombatActions, { context: this } );
      }

      // Remove ações do período da remobilização
      function unsetRedeploymentPeriodActions() {
        // Itera por cartas a se remover ações
        for( let card of targetCards ) {
          // Remove ações da carta alvo
          while( card.actions.length ) card.actions.shift();

          // Quando existentes, remove eventos de atividade para o controle de ações
          for( let action of [ m.ActionDeploy, m.ActionRetreat, m.ActionSummon, m.ActionEquip, m.ActionRelocate, m.ActionHandle, m.ActionAbsorb ] )
            m.events.cardActivityEnd.any.remove( card, action.controlAvailability, { context: action } );

          // Quando existentes, remove eventos de mudança de equipamentos para o controle de ações
          for( let action of [ m.ActionUnequip, m.ActionTransfer, m.ActionHandle ] )
            m.events.cardContentEnd.item.remove( card, action.controlAvailability, { context: action } );

          // Quando existentes, remove eventos de uso para o controle de ações
          for( let action of [ m.ActionSummon, m.ActionAbsorb ] )
            m.events.cardUseEnd.useInOut.remove( card, action.controlAvailability, { context: action } );

          // Quando existentes, remove eventos de entrada em casa do campo para o controle de ações
          for( let action of [ m.ActionAbsorb ] )
            m.events.fieldSlotCardChangeEnd.enter.remove( card, action.controlAvailability, { context: action } );
        }
      }
    }

    /// Controla ações do período do combate
    flow.controlCombatActions = function ( eventData = {} ) {
      // Identificadores
      var { eventTarget: being, eventCategory, eventType } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.period instanceof m.CombatPeriod );
        m.oAssert( being instanceof m.Being );
        m.oAssert( eventCategory == 'being-readiness' );
        m.oAssert( eventType == being.readiness.status );
      }

      // Limpa ações atuais de ente
      clearCurrentActions: {
        // Remove ações atuais de ente
        while( being.actions.length ) being.actions.shift();

        // Remove eventuais eventos atuais de ente

        /// De mudança de atividade
        for( let action of [
          m.ActionAttack, m.ActionEngage, m.ActionIntercept, m.ActionDisengage, m.ActionHandle, m.ActionChannel, m.ActionExpel, m.ActionDeploy, m.ActionRetreat
        ] )
          m.events.cardActivityEnd.any.remove( being, action.controlAvailability, { context: action } );

        /// De mudança de manobra
        for( let action of [ m.ActionAttack ] )
          m.events.cardContentEnd.maneuver.remove( being, action.controlAvailability, { context: action } );

        /// De mudança de equipamento
        for( let action of [ m.ActionHandle ] )
          m.events.cardContentEnd.item.remove( being, action.controlAvailability, { context: action } );

        /// De entrada em casa do campo
        for( let action of [ m.ActionEngage, m.ActionIntercept, m.ActionDisengage, m.ActionChannel, m.ActionExpel, m.ActionRetreat ] )
          m.events.fieldSlotCardChangeEnd.enter.remove( being, action.controlAvailability, { context: action } );

        /// De mudança de mana
        for( let action of [ m.ActionExpel ] )
          m.events.cardContentEnd.mana.remove( being, action.controlAvailability, { context: action } );
      }

      // Identifica estado de preparo atual do ente alvo, e quando aplicável executa função lhe atinente
      switch( eventType ) {
        case 'prepared':
          return controlPreparedActions.call( this );
        case 'occupied':
          return controlOccupiedActions.call( this );
        case 'exhausted':
          return controlExhaustedActions.call( this );
        default:
          return;
      }

      // Controla ações de entes preparados
      function controlPreparedActions() {
        // Controle de 'atacar'
        attackControl: {
          // Executa controle de 'Atacar'
          m.ActionAttack.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Atacar'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionAttack.controlAvailability, { context: m.ActionAttack } );

          /// De mudança de manobra
          m.events.cardContentEnd.maneuver.add( being, m.ActionAttack.controlAvailability, { context: m.ActionAttack } );
        }

        // Controle de 'engajar'
        engageControl: {
          // Caso alvo não seja um ente físico, encerra bloco
          if( !( being instanceof m.PhysicalBeing ) ) break engageControl;

          // Executa controle de 'Engajar'
          m.ActionEngage.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Engajar'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionEngage.controlAvailability, { context: m.ActionEngage } );

          /// De entrada em casa do campo
          m.events.fieldSlotCardChangeEnd.enter.add( being, m.ActionEngage.controlAvailability, { context: m.ActionEngage } );
        }

        // Controle de 'interceptar'
        interceptControl: {
          // Caso alvo não seja um ente físico, encerra bloco
          if( !( being instanceof m.PhysicalBeing ) ) break interceptControl;

          // Executa controle de 'Interceptar'
          m.ActionIntercept.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Interceptar'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionIntercept.controlAvailability, { context: m.ActionIntercept } );

          /// De entrada em casa do campo
          m.events.fieldSlotCardChangeEnd.enter.add( being, m.ActionIntercept.controlAvailability, { context: m.ActionIntercept } );
        }

        // Controle de 'desengajar'
        disengageControl: {
          // Caso alvo não seja um ente físico, encerra bloco
          if( !( being instanceof m.PhysicalBeing ) ) break disengageControl;

          // Executa controle de 'Desengajar'
          m.ActionDisengage.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Desengajar'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionDisengage.controlAvailability, { context: m.ActionDisengage } );

          /// De entrada em casa do campo
          m.events.fieldSlotCardChangeEnd.enter.add( being, m.ActionDisengage.controlAvailability, { context: m.ActionDisengage } );
        }

        // Controle de 'manejar'
        handleControl: {
          // Caso ente alvo não seja um humanoide, encerra bloco
          if( !( being instanceof m.Humanoid ) ) break handleControl;

          // Executa controle de 'Manejar'
          m.ActionHandle.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Manejar'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionHandle.controlAvailability, { context: m.ActionHandle } );

          /// De mudança de equipamento
          m.events.cardContentEnd.item.add( being, m.ActionHandle.controlAvailability, { context: m.ActionHandle } );
        }

        // Controle de 'canalizar'
        channelControl: {
          // Caso ente alvo não seja um canalizador, encerra bloco
          if( !being.content.stats?.combativeness?.channeling ) break channelControl;

          // Executa controle de 'Canalizar'
          m.ActionChannel.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Canalizar'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionChannel.controlAvailability, { context: m.ActionChannel } );

          /// De entrada em casa do campo
          m.events.fieldSlotCardChangeEnd.enter.add( being, m.ActionChannel.controlAvailability, { context: m.ActionChannel } );
        }

        // Controle de 'expelir'
        expelControl: {
          // Caso ente alvo não seja um humanoide, encerra bloco
          if( !( being instanceof m.Humanoid ) ) break expelControl;

          // Caso ente alvo não seja um metothe, encerra bloco
          if( !being.content.stats.combativeness.channeling?.paths.metoth.skill ) break expelControl;

          // Executa controle de 'Expelir'
          m.ActionExpel.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Expelir'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionExpel.controlAvailability, { context: m.ActionExpel } );

          /// De mudança de mana
          m.events.cardContentEnd.mana.add( being, m.ActionExpel.controlAvailability, { context: m.ActionExpel } );

          /// De entrada em casa do campo
          m.events.fieldSlotCardChangeEnd.enter.add( being, m.ActionExpel.controlAvailability, { context: m.ActionExpel } );
        }

        // Controle de 'mobilizar'
        deployControl: {
          // Caso ente alvo não seja um goblin, encerra bloco
          if( !( being instanceof m.Goblin ) ) break deployControl;

          // Executa controle de 'Mobilizar'
          m.ActionDeploy.controlAvailability( { eventTarget: being } );

          // Adiciona evento para o controle da disponibilidade de ação 'Mobilizar'
          m.events.cardActivityEnd.any.add( being, m.ActionDeploy.controlAvailability, { context: m.ActionDeploy } );
        }

        // Controle de 'recuar'
        retreatControl: {
          // Caso ente alvo não seja um goblin, encerra bloco
          if( !( being instanceof m.Goblin ) ) break retreatControl;

          // Caso ente alvo seja um comandante, encerra bloco
          if( being.content.stats?.command ) break retreatControl;

          // Executa controle de 'Recuar'
          m.ActionRetreat.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Recuar'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionRetreat.controlAvailability, { context: m.ActionRetreat } );

          /// De entrada em casa do campo
          m.events.fieldSlotCardChangeEnd.enter.add( being, m.ActionRetreat.controlAvailability, { context: m.ActionRetreat } );
        }
      }

      // Controla ações de entes ocupados
      function controlOccupiedActions() {
        // Controle de 'abortar'
        abortControl: {
          // Caso ente alvo não esteja acionando nenhuma ação, encerra bloco
          if( !m.GameAction.currents.some( action => action.committer == being ) ) break abortControl;

          // Executa controle de 'Abortar'
          m.ActionAbort.controlAvailability( { eventTarget: being } );
        }
      }

      // Controla ações de entes esgotados
      function controlExhaustedActions() {
        // Controle de 'interceptar'
        interceptControl: {
          // Caso alvo não seja um ente físico, encerra bloco
          if( !( being instanceof m.PhysicalBeing ) ) break interceptControl;

          // Executa controle de 'Interceptar'
          m.ActionIntercept.controlAvailability( { eventTarget: being } );

          // Adiciona eventos para o controle da disponibilidade de ação 'Interceptar'

          /// De mudança de atividade
          m.events.cardActivityEnd.any.add( being, m.ActionIntercept.controlAvailability, { context: m.ActionIntercept } );

          /// De entrada em casa do campo
          m.events.fieldSlotCardChangeEnd.enter.add( being, m.ActionIntercept.controlAvailability, { context: m.ActionIntercept } );
        }
      }
    }

    /// Restaura estatísticas de entes no campo
    flow.restoreFieldBeingStats = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio alvo
      if( eventData.method != 'start' ) return false;

      // Identificadores
      var { field } = match.environments,
          targetBeings = [ ...field.grids.odd.cards, ...field.divider.cards, ...field.grids.even.cards ];

      // Restaura estatísticas de entes alvo
      for( let being of targetBeings ) being.resetDynamicStats();
    }

    /// Ajusta nomes de jogadas vinculadas a jogadores
    flow.adjustPlayerMoveNames = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio alvo
      if( eventData.method != 'start' ) return false;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( this.moves.every( move => move.source instanceof m.GamePlayer ) );

      // Itera por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Itera por jogadas da paridade alvo
        for( let i = 0; i < this.moves[ parity ].length; i++ ) {
          // Captura jogada atual
          let move = this.moves[ parity ][ i ];

          // Adiciona contagem da jogada a seus nomes

          /// Nome
          move.name += '-' + ( i + 1 );

          /// Nome de exibição
          move.displayName += ' ' + ( i + 1 );
        }
      }
    }

    /// Limpa informações relativas a ações
    flow.clearActionData = function ( eventData = {} ) {
      // Apenas executa função ao fim do estágio alvo
      if( eventData.method != 'end' ) return false;

      // Identificadores
      var { decks: matchDecks } = match,
          targetCards = matchDecks.getAllCards();

      // Itera por cartas alvo
      for( let card of targetCards ) {
        // Remove registro de ações singulares da carta alvo
        while( card.actions.singleCommitments.length ) card.actions.singleCommitments.shift();

        // Filtra ativos
        if( !( card instanceof m.Being ) ) continue;

        // Limpa custo de fluxo gasto com ações
        card.actions.spentFlowCost = 0;
      }

      // Impede ações em andamento, da mais antiga a mais atual
      while( m.GameAction.currents.length ) m.GameAction.currents.oCycle( -1 ).complete( 'prevent' );
    }

    /// Aplica condições para o fim da etapa atual
    flow.applyStepEndConditions = function ( eventData = {} ) {
      // Apenas executa função ao fim do estágio alvo
      if( eventData.method != 'end' ) return false;

      // Identificadores
      var { players: matchPlayers, decks: matchDecks, environments: matchEnvironments } = match,
          targetStep = eventData.stage.getParentStage( m.FlowStep );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( [ 'arrangement-step', 'deployment-step', 'allocation-step', 'battle-step' ].includes( targetStep.name ) );

      // Identifica etapa alvo, e executa função lhe atinente
      switch( targetStep.name ) {
        case 'battle-step':
          return applyBattleStepConditions();
        default:
          return applySetupStepConditions();
      }

      // Aplica condições para fim das etapas na fase do preparo
      function applySetupStepConditions() {
        // Identificadores
        var finishStep = () => m.events.flowChangeEnd.turn.add( match, flow.step.progress, { context: flow.step, once: true } );

        // Para todas as etapas, avança fluxo caso seu turno tenha se encerrado sem que ao menos 1 de suas jogadas tenha sido concluída
        if( flow.moves.every( move => move.development < 1 ) ) return finishStep();

        // Para a etapa do arranjo, avança fluxo caso turno concluído tenha sido o 5
        if( targetStep.name == 'arrangement-step' && flow.turn.counter >= 5 ) return finishStep();
      }

      // Aplica condições para fim da etapa da batalha
      function applyBattleStepConditions() {

      }
    }

    /// Abre jogadas, e prepara seus entes
    flow.openMoves = function ( eventData = {} ) {
      // Se chamada via evento, apenas executa função ao início do estágio alvo
      if( eventData.method && eventData.method != 'start' ) return false;

      // Identificadores
      var { players: matchPlayers, decks: matchDecks, environments: matchEnvironments } = match,
          { stage: parityStage = this.parity } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( parityStage instanceof m.FlowParity );

      // Identifica se jogadas do estágio alvo devem ser abertas segundo a etapa
      switch( this.step.name ) {
        case 'arrangement-step': {
          // Identificadores
          let isWithValidSideDeck = Boolean( matchDecks[ parityStage.parity ].sideDeck?.cards.some( card => !card.content.stats?.command ) );

          // Não abre jogadas da etapa do arranjo caso seu controlador não tenha um baralho coadjuvante válido
          if( !isWithValidSideDeck ) return false;

          // Encerra operação
          break;
        }
        case 'deployment-step': {
          // Identificadores
          let isWithFullFieldGrid = matchEnvironments.field.grids[ parityStage.parity ].slots.every( slot => slot.card ),
              isWithoutFullCommitters = matchDecks[ parityStage.parity ].cards.beings.every(
                being => !being.actions.some( action => action.commitment.subtype == 'full' )
              );

          // Não abre jogadas da etapa da mobilização caso a grade do campo do controlador esteja completamente ocupada ou ele não possa acionar ações plenas
          if( isWithFullFieldGrid || isWithoutFullCommitters ) return false;

          // Encerra operação
          break;
        }
        case 'allocation-step': {
          // Identificadores
          let { beings: deckBeings, items: deckItems, spells: deckSpells } = matchDecks[ parityStage.parity ].cards,
              isEquipDoable =
                deckBeings.some( card => card.actions.some( action => action instanceof m.ActionEquip ) ) &&
                deckItems.some( card => card.activity == 'suspended' ),
              isChannelDoable =
                deckBeings.some( card => card.actions.some( action => action instanceof m.ActionChannel ) ) && deckSpells.some( card =>
                  [ 'suspended', 'active' ].includes( card.activity ) && !card.isInUse && card.content.typeset.duration == 'persistent'
                );

          // Não abre jogadas da etapa da alocação caso não seja possível ao controlador acionar nem a ação 'equipar', nem a ação 'canalizar'
          if( !isEquipDoable && !isChannelDoable ) return false;

          // Encerra operação
          break;
        }
      }

      // Itera por jogadas na paridade alvo
      for( let move of parityStage.children ) {
        // Abre jogada alvo
        move.isOpen = true;

        // Caso se esteja no período do combate, prepara seu ente
        if( this.period instanceof m.CombatPeriod ) move.source.readiness.change( 'prepared' );
      }
    }

    /// Desprepara entes, e define os a serem considerados adiantados no próximo combate
    flow.resetReadiness = function ( eventData = {} ) {
      // Apenas executa função ao fim do estágio alvo
      if( eventData.method != 'end' ) return false;

      // Identificadores
      var { decks: matchDecks } = match,
          matchBeings = matchDecks.getAllCards( { skipAssets: true, skipSideDeck: true } );

      // Itera por entes da partida
      for( let being of matchBeings ) {
        // Desprepara ente
        being.readiness.change( 'unprepared' );

        // Filtra comandantes
        if( being.content.stats?.command ) continue;

        // Define adiantamento do ente para o próximo combate
        being.readiness.isForwarded = this.moves.some( move => move.source == being && move.development == 0 );
      }
    }

    /// Controla exibição do texto suspenso sobre disponibilidade de entes
    flow.controlBeingHoverTexts = function ( eventData = {} ) {
      // Identificadores
      var { eventTarget, eventCategory } = eventData;

      // Validação
      if(  m.app.isInDevelopment ) m.oAssert( [ 'flow-change', 'being-readiness' ].includes( eventCategory ) );

      // Delega execução da operação em função do tipo do evento
      return eventCategory == 'flow-change' ? controlHoverTextByFlow.call( this ) : m.Being.updateReadinessText( { currentTarget: eventTarget } );

      // Controle da exibição do texto suspenso para eventos de fluxo
      function controlHoverTextByFlow() {
        // Identificadores
        var { method } = eventData,
            { decks: matchDecks } = match,
            matchBeings = matchDecks.getAllCards( { skipAssets: true, skipSideDeck: true } ),
            targetBeing = matchBeings.find( being => being.oCheckCursorOver() );

        // Controle para o início de períodos do combate
        if( method == 'start' ) {
          // Para caso haja um ente sobre que cursor esteja e ele esteja no campo
          if( targetBeing?.slot instanceof m.FieldSlot ) {
            // Atualiza texto sobre seu estado de preparo
            targetBeing.hoverText = m.languages.keywords.getReadiness( targetBeing.readiness.status );

            // Exibe texto sobre seu estado de preparo
            m.app.showHoverText.call( targetBeing );
          }

          // Adiciona evento de controle do texto suspenso de entes em função de seu preparo
          for( let being of matchBeings ) m.events.beingReadinessEnd.any.add( being, this.controlBeingHoverTexts, { context: this } );
        }
        // Controle para o fim de períodos do combate
        else if( method == 'end' ) {
          // Para caso haja um ente sobre que cursor esteja
          if( targetBeing ) {
            // Cancela eventual exibição programada do texto suspenso do ente
            m.app.hoverTextTimeout &&= clearTimeout( m.app.hoverTextTimeout ) ?? null;

            // Captura texto suspenso do ente, se existente
            let readinessHoverText = m.GameScreen.current.children.find( child => child.name == 'being-readiness-hover-text' );

            // Remove texto suspenso do ente, caso exista
            if( readinessHoverText ) m.app.removeHoverText( readinessHoverText );
          }

          // Remove evento de controle do texto suspenso de entes em função de seu preparo
          for( let being of matchBeings ) m.events.beingReadinessEnd.any.remove( being, this.controlBeingHoverTexts, { context: this } );
        }
      }
    }

    /// Avança fluxo, em alguns casos após certo intervalo
    flow.advance = function ( eventData = {} ) {
      // Se chamada via evento, apenas executa função ao início do estágio alvo
      if( eventData.method && eventData.method != 'start' ) return false;

      // Não executa função caso fluxo já esteja programado para ser avançado
      if( this.advanceTimeout ) return false;

      // Identificadores
      var currentParity = this.parity.parity,
          isWithOpenMoves = this.moves[ currentParity ].some( move => move.isOpen ),
          isWithActionsInProgress = m.GameAction.currents.some(
            action => action.committer instanceof m.Being && ( action.committer.deck ?? action.committer.summoner.deck ).owner.parity == currentParity
          );

      // Caso não haja nenhuma jogada aberta para o jogador da paridade alvo e ele não tenha ações em andamento, avança o fluxo quase imediatamente
      if( !isWithOpenMoves && !isWithActionsInProgress ) return this.advanceTimeout = setTimeout( this.progress.bind( this ), 5 );

      // Caso não haja nenhuma jogada aberta para o jogador da paridade alvo na paridade atual, avança o fluxo após pequeno intervalo
      if( !this.parity.children.some( move => move.isOpen ) ) return this.advanceTimeout = setTimeout( this.progress.bind( this ), 500 );

      // Suspende fluxo
      this.suspend();

      // Indica que fluxo foi suspenso
      return false;
    }

    /// Avança fluxo, imediatamente
    flow.progress = function () {
      // Não executa função caso partida lhe relativa não exista mais
      if( GameMatch.current?.flow != this ) return false;

      // Para permitir que fluxo conclua último avanço e evitar erros, atrasa avanço do fluxo caso ele ainda não tenha definido paridade atual como a ativa
      if( !this.parity.parent.children.active ) return this.advance();

      // Identificadores
      var parityTimer = m.GameScreen.current.timers[ this.parity.parity ],
          requiredMove = this.moves[ this.parity.parity ].find( move => move.isRequired && move.isOpen );

      // Limpa programação para avanço do fluxo, caso exista
      this.advanceTimeout &&= clearTimeout( this.advanceTimeout ) ?? null;

      // Não avança o fluxo caso exista 1 ou mais jogadas obrigatórias para o controlador atual
      if( requiredMove )
        return m.noticeBar.show( requiredMove.requiredMessage || m.languages.notices.getFlowText( 'finish-required-move' ) );

      // Indica que fluxo não está suspenso
      this.isSuspended = false;

      // Caso cronômetros já existam, inativa o da paridade atual, quando ativo
      if( parityTimer ) m.GameScreen.current.timers.inactivate( parityTimer );

      // Avança fluxo para próxima paridade
      return this.parity.parent.progress();
    }

    /// Suspende fluxo
    flow.suspend = function () {
      // Não executa função caso fluxo já esteja suspenso
      if( this.isSuspended ) return false;

      // Identificadores
      var parityTimer = m.GameScreen.current.timers[ this.parity.parity ];

      // Limpa programação para avanço do fluxo, caso exista
      this.advanceTimeout &&= clearTimeout( this.advanceTimeout ) ?? null;

      // Indica que fluxo está suspenso
      this.isSuspended = true;

      // Caso cronômetros já existam, ativa o da paridade atual, quando inativo
      if( parityTimer ) m.GameScreen.current.timers.activate( parityTimer );

      // Caso cronômetro para avanço do fluxo esteja habilitado, avança-o após chegar ao fim
      if( this.moveTimer ) return this.advanceTimeout = setTimeout( this.progress.bind( this ), this.moveTimer );

      // Retorna fluxo
      return this;
    }

    /// Controla avanço do fluxo
    flow.controlProgress = function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( event.key != 'Enter' ) return;

      // Não executa função caso haja uma barra sobre ações sendo exibida
      if( m.GameScreen.current.children.some( child => child.name?.startsWith( 'action-' ) && child.name.endsWith( '-static-bar' ) ) ) return;

      // Não executa suspensão do fluxo caso período atual não seja o do combate
      if( !( flow.period instanceof m.CombatPeriod ) && !flow.isSuspended ) return;

      // Tenta liberar ou suspender o fluxo, e captura resultado da tentativa
      let { isSuspended: wasSuspended } = flow,
          operationResult = flow.isSuspended ? flow.progress() : flow.suspend();

      // Para caso operação com fluxo tenha sido realizada com sucesso
      if( operationResult ) {
        // Emite som de ação concluída
        m.assets.audios.soundEffects[ 'click-next' ].play();

        // Notifica usuário que fluxo foi liberado ou suspenso
        m.noticeBar.show( m.languages.notices.getFlowText( wasSuspended ? 'flow-released' : 'flow-suspended' ), 'green', 'fast' );
      }
      // Para caso operação com fluxo não tenha sido realizada com sucesso
      else {
        // Emite som de ação negada
        m.assets.audios.soundEffects[ 'click-deny' ].play();

        // Caso uma mensagem sobre impedimento da operação desejada ainda não tenha sido enviada ao usuário, lança mensagem genérica
        if( operationResult === false )
          m.noticeBar.show( m.languages.notices.getFlowText( wasSuspended ? 'flow-release-failure' : 'flow-suspension-failure' ) );
      }
    }

    // Atribuição de propriedades de 'flow.moves'
    let moves = flow.moves;

    /// Jogadas do jogador ímpar
    moves.odd = [];

    /// Jogadas do jogador par
    moves.even = [];
  }
}

/// Propriedades do protótipo
GameMatch.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: GameMatch }
} );
