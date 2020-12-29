// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const CardSlot = function ( config ) {
  // Validação
  if( [ config.name, config.width, config.height ].some( value => !value ) ) m.messages.error.falsyArgument( 'name, width, height' );

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades

  /// Nome, largura, altura
  for( let configName of [ 'name', 'width', 'height' ] ) this[ configName ] = config[ configName ];

  /// Corpo
  if( typeof this.body == 'function' ) this.body = this.body();

  for( let size of [ 'width', 'height' ] ) this.body[ size ] = this[ size ];

  /// Aparência
  config.style ? this[ config.style ]() : this.styleHide();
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
  // Largura
  width: {
    value: 0, writable: true, enumerable: true
  },
  // Altura
  height: {
    value: 0, writable: true, enumerable: true
  },
  // Corpo da casa, quando vazia
  body: {
    value: () => new PIXI.Sprite( PIXI.utils.TextureCache[ 'cards-slot-body' ] ), writable: true, enumerable: true
  },
  // Deixa casa sem aparência
  styleHide: {
    value: function () {
      this.lineStyle( 0 );
      this.drawRect( 0, 0, this.width, this.height );
      this.removeChild( this.body );
    },
    enumerable: true
  },
  // Deixa casa com aparência de estado inativo
  styleInactive: {
    value: function () {
      this.lineStyle( 1, m.data.colors.red[ 0 ], 1 );
      this.drawRect( 0, 0, this.width, this.height );
      this.addChild( this.body );
    },
    enumerable: true
  },
  // Deixa casa com aparência de estado ativo
  styleActive: {
    value: function () {
      this.lineStyle( 1, m.data.colors.green[ 0 ], 1 );
      this.drawRect( 0, 0, this.width, this.height );
      this.addChild( this.body );
    },
    enumerable: true
  }
} );
