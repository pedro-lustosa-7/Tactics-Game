// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Player = function ( config ) {
  // Iniciação de propriedades
  Player.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( config.name );
    m.oAssert( !config.parity || [ 'odd', 'even' ].includes( config.parity ) );
  }

  // Atribuição de propriedades

  /// Nome, paridade
  for( let configName of [ 'name', 'parity' ] ) this[ configName ] = config[ configName ] || this[ configName ];
}

/// Propriedades do construtor
Object.defineProperties( Player, {
  // Iniciação de propriedades
  init: {
    value: function ( player ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( player instanceof Player );

      // Atribuição de propriedades iniciais

      /// Nome
      player.name = '';

      /// Paridade
      player.parity = '';

      /// Baralhos
      player.decks = {};

      /// Grade do campo
      player.fieldGrid = null;

      /// Rol
      player.pool = null;

      // Atribuição de propriedades de 'decks'
      let decks = player.decks;

      /// Baralhos principais
      decks.main = [];

      /// Baralhos coadjuvantes
      decks.side = [];

      /// Baralho do jogo
      decks.gameDeck = null;
    }
  }
} );
