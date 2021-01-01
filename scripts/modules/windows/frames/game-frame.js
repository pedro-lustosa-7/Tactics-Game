// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameFrame = function ( config ) {
  // Identificadores
  var [ name, y = 0, height, parent, substitute ] = [ config.name, config.y, config.height, config.parent, config.substitute ];

  // Validação
  if( [ name, height, parent ].some( value => !value ) ) m.messages.error.falsyArgument( 'name, y, height, parent' );

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, substituto
  for( let configName of [ 'name', 'substitute' ] ) this[ configName ] = config[ configName ];

  // Configurações do frame

  /// Geração
  this.lineStyle( 1, 0xFFFFFF, 1, 0 );
  this.beginFill( 0x000000 );
  this.drawRect( 0, y, parent.width, height );
  this.endFill();

  /// Inserção
  if( this.substitute ) this.visible = false;
  parent.addChild( this );
}

/// Propriedades iniciais
Object.defineProperties( GameFrame, {

} );

/// Propriedades do protótipo
GameFrame.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: {
    value: GameFrame, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Substituto
  substitute: {
    value: undefined, writable: true, enumerable: true
  },
  // Exibe frame
  show: {
    value: function () {
      if( this.substitute ) this.substitute.visible = false;
      this.visible = true;
    },
    enumerable: true
  },
  // Esconde frame
  hide: {
    value: function () {
      this.visible = false;
      if( this.substitute ) this.substitute.visible = true;
    },
    enumerable: true
  }
} );
