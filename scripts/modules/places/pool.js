// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const Pool = function ( config ) {
  // Validação
  if( ![ 'odd', 'even' ].includes( config.parity ) ) throw new Error( 'Argument "parity" must be "odd" or "even".' );

  // Superconstrutor
  PIXI.Sprite.call( this, PIXI.utils.TextureCache[ 'the-pool' ] );

  // Atribuição de propriedades

  /// Nome
  this.name = config.name || `${ config.parity }-pool`;

  /// Paridade
  this.parity = config.parity;

  /// Banca

  //// Geração
  var table = this.table = new m.Table( { parity: this.parity } );

  //// Posicionamento
  table.position.set( this.width * .5 - table.width * .5, 20 );

  /// Reserva

  //// Geração
  var reserve = this.reserve = new m.Reserve( { parity: this.parity } );

  //// Posicionamento
  reserve.position.set( this.width * .5 - reserve.width * .5, this.height - ( reserve.height + 20 ) );

  // Inclusão dos ambientes no rol
  this.addChild( table, reserve );
}

// Propriedades iniciais
Object.defineProperties( Pool, {
  // Nome
  name: {
    value: 'pool', enumerable: true
  },
  // Letra identificadora
  charId: {
    value: 'P', enumerable: true
  }
} );

// Propriedades do protótipo
Pool.prototype = Object.create( PIXI.Sprite.prototype, {
  // Construtor
  constructor: {
    value: Pool, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Paridade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Banca
  table: {
    value: undefined, writable: true, enumerable: true
  },
  // Reserva
  reserve: {
    value: undefined, writable: true, enumerable: true
  }
} );
