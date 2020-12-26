/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base do módulo
export const messages = {};

// Propriedades iniciais
Object.defineProperties( messages, {
  error: {
    value: {}, enumerable: true
  }
} );

// Propriedades de error
Object.defineProperties( messages.error, {
  falsyArgument: {
    value: function ( argument ) {
      throw new Error( `Argument "${argument}" cannot be falsy.` );
    },
    enumerable: true
  }
} );
