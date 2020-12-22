/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base do módulo
export const data = {};

// Propriedades iniciais
Object.defineProperties( data, {
  creators: {
    value: {
      coders: [ 'Pedro Lustosa' ]
    },
    enumerable: true
  },
  fonts: {
    value: {
      defaultFamily: 'Source Sans Pro', defaultPadding: 2
    },
    enumerable: true
  }
} );
