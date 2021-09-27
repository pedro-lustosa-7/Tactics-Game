// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const GameMatch = function ( config ) {
  // Iniciação de propriedades
  GameMatch.init( this );

  // Identificadores
  var [ name, players ] = [ config.name, config.players ],
      gameDecks = config.gameDecks || { odd: players.odd.decks.gameDeck, even: players.even.decks.gameDeck },
      environments = this.environments;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ players.odd, players.even ].every( player => player instanceof m.Player ) );
    m.oAssert( [ gameDecks.odd, gameDecks.even ].every( deck => deck instanceof m.MainDeck ) );
  }

  // Atribuição de propriedades

  /// Nome
  this.name = name || this.name;

  /// Jogadores
  for( let parity in players ) {
    // Definição da paridade do jogador
    players[ parity ].parity = parity;

    // Atribuição do jogador à partida
    this.players[ parity ] = players[ parity ];
  }

  /// Baralhos
  for( let parity in players ) {
    // Atribuição do jogador ao baralho
    gameDecks[ parity ].owner = this.players[ parity ];

    // Atribuição do baralho ao jogador
    this.players[ parity ].decks.gameDeck = gameDecks[ parity ];

    // Atribuição do baralho à partida
    this.decks[ parity ] = gameDecks[ parity ];
  }

  /// Ambientes

  //// Campo
  environments.field = new m.Field( {
    owners: { odd: this.players.odd, even: this.players.even }
  } );

  //// Róis
  for( let parity in players ) environments.pools[ parity ] = new m.Pool( { owner: this.players[ parity ] } );
}

/// Propriedades do construtor
Object.defineProperties( GameMatch, {
  // Retorna partida atual
  current: {
    value: null, writable: true, enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function ( match ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( match instanceof GameMatch );

      // Atribuição de propriedades iniciais

      /// Nome
      match.name = '';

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
              // Adiciona evento para atualizar listas de atividade do baralho do jogo em função de mudança de atividade da carta
              m.events.cardActivityEnd.any.add( card, playerGameDeck.updateActivityList, { context: playerGameDeck } );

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
          this[ parity ].cards.concat( this[ parity ].sideDeck?.cards || [] ).forEach( function ( card ) {
            // Remove evento para atualizar listas de atividade do baralho do jogo em função de mudança de atividade da carta
            m.events.cardActivityEnd.any.remove( card, decks[ parity ].updateActivityList, { context: decks[ parity ] } );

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
        var [ field, pools ] = [ environments.field, environments.pools ];

        // Inclusão dos ambientes
        m.GameScreen.current.addChild( field, pools.odd, pools.even );

        switch( m.app.layoutMode ) {
          // Layout a ladear campo com róis
          case 1:
            // Posicionamento do campo
            field.position.set( m.app.pixi.screen.width * .5 - field.width * .5, m.app.pixi.screen.height * .5 - field.height * .5 );

            // Posicionamento dos róis
            pools.odd.position.set( 0, m.app.pixi.screen.height * .5 - pools.odd.height * .5 );
            pools.even.position.set( m.app.pixi.screen.width - pools.even.width, m.app.pixi.screen.height * .5 - pools.even.height * .5 );

            // Controla visibilidade dos róis
            [ pools.odd.visible, pools.even.visible ] = [ true, true ];
            break;
          // Layout a exibir róis de um lado e campo de outro
          case 2:
          // Posicionamento dos róis
          pools.odd.position.set( 0, m.app.pixi.screen.height * .5 - pools.odd.height * .5 );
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
} );
