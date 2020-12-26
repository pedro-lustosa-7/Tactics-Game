/*** Módulos ***/

import * as m from '../../../modules.js';

/*** Identificadores ***/

// Base do módulo
export const CardSlot = function ( config ) {
  /* Propriedades de iniciação */

  // Nome
  if( !( this.name = config.name ) ) m.messages.error.falsyArgument( 'name' );
};

// Propriedades do protótipo
Object.defineProperties( CardSlot.prototype, {
  // Nome da casa
  name: {
    value: '', writable: true, enumerable: true
  },
  // Largura da casa
  width: {
    value: 0, writable: true, enumerable: true
  },
  // Altura da casa
  height: {
    value: 0, writable: true, enumerable: true
  },
  // Preenchimento da casa
  fill: {
    value: undefined, writable: true, enumerable: true
  },
  // Borda da casa
  border: {
    value: undefined, writable: true, enumerable: true
  }
} );
