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

  // Atribuição de propriedades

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

      // Itera por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Adiciona evento para, na barra de informações, atualização de pontos de destino do jogador alvo
        m.events.fatePointsChangeEnd.any.add( this.players[ parity ], m.GameScreen.current.infoBar.updateFateData, { context: m.GameScreen.current.infoBar } );

        // Confere a jogador alvo pontos de destino intransitivos
        this.players[ parity ].fatePoints.increase( 2 );
      }

      // Exibe molduras do campo
      for( let frame of [ 2, 3 ] ) m.GameScreen.current.frames[ frame ].show();
    }

    // Atribuição de propriedades de 'players'
    let players = match.players;

    /// Ímpar
    players.odd = undefined;

    /// Par
    players.even = undefined;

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
            m.events.cardActivityEnd.any.add( card, playerGameDeck.updateActivityList, { context: playerGameDeck } );

            // Adiciona evento para, na barra de informações, atualizar seção de dados do baralho
            m.events.cardActivityEnd.any.add( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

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
      // Iteração por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Remoção das cartas
        match.environments.pools[ parity ].clear();

        // Remoção de eventos das cartas
        this[ parity ].cards.concat( this[ parity ].sideDeck?.cards ?? [] ).forEach( function ( card ) {
          // Remove evento para atualizar arranjos de atividade do baralho do jogo em função de mudança de atividade da carta
          m.events.cardActivityEnd.any.remove( card, decks[ parity ].updateActivityList, { context: decks[ parity ] } );

          // Remove evento para, na barra de informações, atualizar seção de dados do baralho
          m.events.cardActivityEnd.any.remove( card, m.GameScreen.current.infoBar.updateDeckData, { context: m.GameScreen.current.infoBar } );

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

      // Inclusão dos ambientes
      m.GameScreen.current.addChild( field, pools.odd, pools.even );

      // Define posicionamento dos ambientes a partir do modo de layout da tela
      switch( m.BoardScreen.layoutMode ) {
        // Layout a ladear campo com róis
        case 1:
          // Posicionamento do campo
          field.position.set(
            m.app.pixi.screen.width * .5 - field.width * .5, infoBar.height + ( m.app.pixi.screen.height - infoBar.height ) * .5 - field.height * .5
          );

          // Posicionamento dos róis

          /// Ímpar
          pools.odd.position.set(
            0, infoBar.height + ( m.app.pixi.screen.height - infoBar.height ) * .5 - pools.odd.height * .5
          );

          /// Par
          pools.even.position.set(
            m.app.pixi.screen.width - pools.even.width, infoBar.height + ( m.app.pixi.screen.height - infoBar.height ) * .5 - pools.even.height * .5
          );

          // Controla visibilidade dos róis
          pools.odd.visible = pools.even.visible = true;

          // Encerra operação
          break;
        // Layout a exibir róis de um lado e campo de outro
        case 2:
          // Posicionamento dos róis

          /// Ímpar
          pools.odd.position.set( 0, m.app.pixi.screen.height * .5 - pools.odd.height * .5 );

          /// Par
          pools.even.position.set( 0, m.app.pixi.screen.height * .5 - pools.even.height * .5 );

          // Posicionamento do campo
          field.position.set( pools.odd.width + 25, m.app.pixi.screen.height * .5 - field.height * .5 );

          // Controla visibilidade dos róis
          [ pools.odd.visible, pools.even.visible ] = [ true, false ];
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

    // Atribuição de propriedades de 'flow.moves'
    let moves = flow.moves;

    /// Jogadas do jogador ímpar
    moves.odd = [];

    /// Jogadas do jogador par
    moves.even = [];
  }
}
