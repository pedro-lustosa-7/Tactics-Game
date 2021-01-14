// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Environment = function ( config ) {
  // Superconstrutor
  PIXI.Container.call( this );
}

/// Propriedades do protótipo
Environment.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: Environment, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  }
} );
