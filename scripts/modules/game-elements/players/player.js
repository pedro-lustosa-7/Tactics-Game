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
    m.oAssert( [ 'odd', 'even' ].includes( parity ), 'Argument "parity" must be "odd" or "even".' );
  }

  // Atribuição de propriedades

  /// Nome, paridade
  for( let configName of [ 'name', 'parity' ] ) this[ configName ] = config[ configName ];
}

/// Propriedades do protótipo
Object.defineProperties( Player.prototype, {
  // Construtor
  constructor: {
    value: Player, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Paridade
  parity: {
    value: '', writable: true, enumerable: true
  }
} );
