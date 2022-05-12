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
    odd: new m.Player( { parity: 'odd', user: decks.odd.owner } ),
    even: new m.Player( { parity: 'even', user: decks.even.owner } )
  } );

  /// Baralhos

  //// Geração
  Object.assign( this.decks, {
    odd: new m.MainDeck( { name: decks.odd.name, owner: this.players.odd } ),
    even: new m.MainDeck( { name: decks.even.name, owner: this.players.even } )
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

  /// Para adicionar pontos de destino intransitivos pré-definidos
  m.events.flowChangeEnd.precombatBreakPeriod.add( this, this.players.addDefaultFatePoints, { context: this.players } );

  /// Para limpar pontos de destino
  for( let flowEvent of [ 'round', 'battleTurn', 'redeploymentPeriod' ] )
    m.events.flowChangeEnd[ flowEvent ].add( this, this.players.clearFatePoints, { context: this.players } );

  /// Adição de ações
  for( let flowEvent of [ 'setupTurn', 'combatPeriod', 'redeploymentPeriod' ] )
    m.events.flowChangeEnd[ flowEvent ].add( this, this.flow.setActions, { context: this.flow } );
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

    /// Inicia uma partida
    match.begin = function () {
      // Dispõe ambientes
      this.environments.arrange();

      // Dispõe baralhos
      this.decks.arrange();

      // Inicia rodada
      this.flow.round.start();
    }

    // Atribuição de propriedades de 'players'
    let players = match.players;

    /// Ímpar
    players.odd = undefined;

    /// Par
    players.even = undefined;

    /// Adiciona pontos de destino intransitivos pré-definidos
    players.addDefaultFatePoints = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio alvo
      if( eventData.method != 'start' ) return false;

      // Confere a jogadores pontos de destino intransitivos
      for( let parity of [ 'odd', 'even' ] ) this[ parity ].fatePoints.increase( 2 );
    }

    /// Limpa pontos de destino
    players.clearFatePoints = function ( eventData = {} ) {
      // Apenas executa função ao fim do estágio alvo
      if( eventData.method != 'end' ) return false;

      // Zera pontos de destino de jogadores
      for( let parity of [ 'odd', 'even' ] ) this[ parity ].fatePoints.decrease( Infinity, eventData.eventType == 'round' ? 'all' : 'intransitive' );
    }

    // Atribuição de propriedades de 'decks'
    let decks = match.decks;

    /// Ímpar
    decks.odd = undefined;

    /// Par
    decks.even = undefined;

    /// Dispõe baralhos em seus róis
    decks.arrange = function () {
      // Disposição dos baralhos em seus respectivos ambientes
      for( let parity of [ 'odd', 'even' ] ) {
        // Captura baralhos do jogador alvo
        let playerGameDeck = this[ parity ],
            playerDecks = [ playerGameDeck ].concat( playerGameDeck.sideDeck || [] );

        for( let deck of playerDecks ) {
          for( let card of deck.cards ) {
            // Adiciona evento para atualizar arranjos de atividade do baralho do jogo em função de mudança de atividade da carta
            m.events.cardActivityEnd.any.add( card, playerGameDeck.updateActivityLists, { context: playerGameDeck } );

            // Adiciona evento para atualizar arranjo de uso do baralho do jogo em função de mudança de uso da carta
            m.events.cardUseEnd.any.add( card, playerGameDeck.updateUseList, { context: playerGameDeck } );

            // Adiciona evento para, na barra de informações, atualizar seção de dados do baralho segundo mudanças de atividade
            m.events.cardActivityEnd.any.add( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

            // Adiciona evento para, na barra de informações, atualizar seção de dados do baralho segundo mudanças de uso
            m.events.cardUseEnd.any.add( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

            // Adiciona evento para atualizar estilo de casa de uma carta conforme atividade desta
            m.events.cardActivityEnd.any.add( card, m.CardSlot.updateSlotStyle, { context: m.CardSlot } );

            // Adiciona evento para atualizar estilo de casa de uma carta conforme uso desta
            if( !( card instanceof m.Being ) ) m.events.cardUseEnd.any.add( card, m.CardSlot.updateSlotStyle, { context: m.CardSlot } );

            // Coloca carta em seu respectivo ambiente
            match.environments.pools[ parity ].put( card );

            // Suspende cartas no baralho principal
            if( deck instanceof m.MainDeck ) card.inactivate( 'suspended' );
          }
        }
      }
    }

    /// Remove dos ambientes da partida todas as cartas de baralhos
    decks.clear = function () {
      // Remoção das cartas do campo
      match.environments.field.clear();

      // Iteração por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Remoção das cartas dos róis
        match.environments.pools[ parity ].clear();

        // Remoção de eventos das cartas
        this[ parity ].cards.concat( this[ parity ].sideDeck?.cards ?? [] ).forEach( function ( card ) {
          // Remove evento para atualizar arranjos de atividade do baralho do jogo em função de mudança de atividade da carta
          m.events.cardActivityEnd.any.remove( card, decks[ parity ].updateActivityLists, { context: decks[ parity ] } );

          // Remove evento para atualizar arranjo de uso do baralho do jogo em função de mudança de uso da carta
          m.events.cardUseEnd.any.remove( card, decks[ parity ].updateUseList, { context: decks[ parity ] } );

          // Remove evento para, na barra de informações, atualizar seção de dados do baralho segundo mudanças de atividade
          m.events.cardActivityEnd.any.remove( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

          // Adiciona evento para, na barra de informações, atualizar seção de dados do baralho segundo mudanças de uso
          m.events.cardUseEnd.any.remove( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

          // Remove evento para atualizar estilo de casa de uma carta conforme atividade desta
          m.events.cardActivityEnd.any.remove( card, m.CardSlot.updateSlotStyle, { context: m.CardSlot } );

          // Remove evento para atualizar estilo de casa de uma carta conforme uso desta
          m.events.cardUseEnd.any.remove( card, m.CardSlot.updateSlotStyle, { context: m.CardSlot } );
        } );
      }
    }

    // Atribuição de propriedades de 'environments'
    let environments = match.environments;

    /// Campo
    environments.field = undefined;

    /// Róis
    environments.pools = {};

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

    /// Atribui a cartas ações possíveis segundo palco do fluxo atual
    flow.setActions = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio alvo
      if( eventData.method != 'start' ) return false;

      // Captura estágio que controla ações geradas
      let targetStage = eventData.stage instanceof m.SetupTurn ? eventData.stage.getParentStage( m.FlowStep ) : eventData.stage;

      // Identifica estágio alvo, e executa função lhe atinente
      // switch( targetStage ) {
      //   case :
      //
      //     break;
      //   default:
      //
      // }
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
