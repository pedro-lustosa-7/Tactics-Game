// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const GameMatch = function ( config ) {
  // Iniciação de propriedades
  GameMatch.init( this );

  // Identificadores
  var [ name, players ] = [ config.name, config.players ],
      mainDecks = config.mainDecks || { odd: players.odd.decks.main, even: players.even.decks.main },
      sideDecks = config.sideDecks || { odd: players.odd.decks.side, even: players.even.decks.side },
      environments = this.environments;

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ players.odd, players.even ].every( player => player instanceof m.Player ) );
    m.oAssert( [ mainDecks.odd, mainDecks.even ].every( deck => deck instanceof m.MainDeck ) );
    m.oAssert( [ sideDecks.odd, sideDecks.even ].every( deck => deck === null || deck instanceof m.SideDeck ) );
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
  for( let decks of [ mainDecks, sideDecks ] ) {
    for( let parity in players ) {
      // Atribuição do jogador ao baralho
      if( decks[ parity ] ) decks[ parity ].owner = this.players[ parity ];

      // Atribuição do baralho ao jogador
      this.players[ parity ].decks[ decks == mainDecks ? 'main' : 'side' ] = decks[ parity ];

      // Atribuição do baralho à partida
      if( decks[ parity ] ) this.decks[ parity ].push( decks[ parity ] );
    }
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
  // Iniciação de propriedades
  init: {
    value: function ( match ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( match instanceof GameMatch );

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

      // Atribuição de propriedades de 'decks'
      let decks = match.decks;

      /// Ímpar
      decks.odd = [];

      /// Par
      decks.even = [];

      /// Dispõe baralhos em seus róis
      decks.arrange = function () {
        // Disposição dos baralhos em seus respectivos ambientes
        for( let parity of [ 'odd', 'even' ] ) {
          // Captura baralhos do jogador alvo
          let playerDecks = this[ parity ];

          for( let deck of playerDecks ) {
            for( let card of deck.cards ) {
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
        // Remoção das cartas
        for( let parity of [ 'odd', 'even' ] ) match.environments.pools[ parity ].clear();
      }

      // Atribuição de propriedades de 'environments'
      let environments = match.environments;

      /// Campo
      environments.field = undefined;

      /// Róis
      environments.pools = {};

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
