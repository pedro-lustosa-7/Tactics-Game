// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Pool = function ( config ) {
  // Identificadores
  var [ name, owner ] = [ config.name, config.owner ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( owner instanceof m.Player, 'Argument "owner" must be an instance of Player.' );
  }

  // Superconstrutor
  PIXI.Sprite.call( this, PIXI.utils.TextureCache[ 'the-pool' ] );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || `${ owner.parity }-pool`;

  /// Dono
  this.owner = owner;

  /// Paridade
  this.parity = this.owner.parity;

  /// Banca

  //// Geração
  var table = this.table = new m.Table( { pool: this } );

  //// Posicionamento
  table.position.set( this.width * .5 - table.width * .5, Pool.paddingY );

  /// Reserva

  //// Geração
  var reserve = this.reserve = new m.Reserve( { pool: this } );

  //// Posicionamento
  reserve.position.set( this.width * .5 - reserve.width * .5, this.height - ( reserve.height + Pool.paddingY ) );

  // Inclusão dos ambientes no rol
  this.addChild( table, reserve );
}

/// Propriedades iniciais
Object.defineProperties( Pool, {
  // Nome
  name: {
    value: 'pool', enumerable: true
  },
  // Letra identificadora
  charId: {
    value: 'P', enumerable: true
  },
  // Preenchimento vertical
  paddingY: {
    value: 20, enumerable: true
  }
} );

/// Propriedades do protótipo
Pool.prototype = Object.create( PIXI.Sprite.prototype, {
  // Construtor
  constructor: {
    value: Pool, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Dono
  owner: {
    value: undefined, writable: true, enumerable: true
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
