// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Player = function ( config ) {
  // Identificadores
  var [ name, parity ] = [ config.name, config.parity ];

  // Validação
  if( !name ) m.messages.error.falsyArgument( 'name' );
  if( ![ 'odd', 'even' ].includes( parity ) ) throw new Error( 'Argument "parity" must be "odd" or "even".' );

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
