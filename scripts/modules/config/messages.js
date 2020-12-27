// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const messages = {};

/// Propriedades iniciais
Object.defineProperties( messages, {
  error: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'error'
Object.defineProperties( messages.error, {
  falsyArgument: {
    value: function ( argumentString ) {
      throw new Error( `Arguments (${argumentString}) cannot be falsy.` );
    },
    enumerable: true
  }
} );
