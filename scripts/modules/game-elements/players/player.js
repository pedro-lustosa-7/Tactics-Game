// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Player = function ( config ) {
  // Identificadores
  var [ name, parity ] = [ config.name, config.parity ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( name );
    m.oAssert( [ 'odd', 'even' ].includes( parity ) );
  }

  // Atribuição de propriedades

  /// Nome, paridade
  for( let configName of [ 'name', 'parity' ] ) this[ configName ] = config[ configName ];
}

/// Propriedades do protótipo
Object.defineProperties( Player.prototype, {
  // Construtor
  constructor: {
    value: Player
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Paridade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Campo
  field: {
    value: undefined, writable: true, enumerable: true
  },
  // Grade do campo
  fieldGrid: {
    value: undefined, writable: true, enumerable: true
  },
  // Rol
  pool: {
    value: undefined, writable: true, enumerable: true
  }
} );
