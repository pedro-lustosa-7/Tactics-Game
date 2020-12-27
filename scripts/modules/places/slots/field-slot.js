// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const FieldSlot = function ( config ) {
  // Superconstrutor
  m.CardSlot.call( this, config );
}

// Propriedades iniciais
Object.defineProperties( FieldSlot, {
  // Largura da casa
  width: {
    value: 106, enumerable: true
  },
  // Altura da casa
  height: {
    value: 148, enumerable: true
  }
} );

// Propriedades do protótipo
FieldSlot.prototype = Object.create( m.CardSlot.prototype, {
  // Construtor
  constructor: {
    value: FieldSlot, enumerable: true
  }
} );
