// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameFrame = function ( config ) {
  // Superconstrutor
  PIXI.Container.call( this );
}

/// Propriedades iniciais
Object.defineProperties( GameFrame, {

} );

/// Propriedades do protótipo
GameFrame.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: GameFrame, enumerable: true
  }
} )
