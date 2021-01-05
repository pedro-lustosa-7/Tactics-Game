// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const CardSlot = function ( config ) {
  // Identificadores
  var [ name, owner, width, height, style ] = [ config.name, config.owner, config.width, config.height, config.style ];

  // Validação
  if( !( owner instanceof m.Player ) ) throw new Error( 'Argument "owner" must be an instance of Player.' );
  if( [ name, width, height ].some( value => !value ) ) m.messages.error.falsyArgument( 'name, width, height' );

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, dono, largura, altura
  for( let configName of [ 'name', 'owner', 'width', 'height' ] ) this[ configName ] = config[ configName ];

  /// Paridade
  this.parity = this.owner.parity;

  /// Plano de fundo
  if( typeof this.background == 'function' ) this.background = this.background();

  for( let size of [ 'width', 'height' ] ) this.background[ size ] = this[ size ];

  /// Aparência
  style ? this[ style ]() : this.hide();
}

/// Propriedades do protótipo
CardSlot.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: {
    value: CardSlot, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Dono
  owner: {
    value: '', writable: true, enumerable: true
  },
  // Paridade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Largura
  width: {
    value: 0, writable: true, enumerable: true
  },
  // Altura
  height: {
    value: 0, writable: true, enumerable: true
  },
  // Plano de fundo
  background: {
    value: () => new PIXI.Sprite( PIXI.utils.TextureCache[ 'cards-slot-body' ] ), writable: true, enumerable: true
  },
  // Deixa casa sem aparência
  hide: {
    value: function () {
      this.lineStyle( 0 );
      this.drawRect( 0, 0, this.width, this.height );
      this.removeChild( this.background );
    },
    enumerable: true
  },
  // Deixa casa com aparência de estado inativo
  inactive: {
    value: function () {
      this.lineStyle( 1, m.data.colors.red[ 0 ], 1, 1 );
      this.drawRect( 0, 0, this.width, this.height );
      this.addChild( this.background );
    },
    enumerable: true
  },
  // Deixa casa com aparência de estado ativo
  active: {
    value: function () {
      this.lineStyle( 1, m.data.colors.green[ 0 ], 1, 1 );
      this.drawRect( 0, 0, this.width, this.height );
      this.addChild( this.background );
    },
    enumerable: true
  }
} );
