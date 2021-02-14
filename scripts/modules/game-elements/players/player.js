// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Player = function ( config ) {
  // Iniciação de propriedades
  Player.init( this );

  // Identificadores
  var [ name, parity ] = [ config.name, config.parity ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( name );
    m.oAssert( !parity || [ 'odd', 'even' ].includes( parity ) );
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

      /// Baralho principal
      decks.main = null;

      /// Baralho coadjuvante
      decks.side = null;
    }
  }
} );
