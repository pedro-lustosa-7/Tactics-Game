// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const data = {};

/// Propriedades iniciais
Object.defineProperties( data, {
  creators: {
    value: {}, enumerable: true
  },
  fonts: {
    value: {}, enumerable: true
  },
  colors: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'creators'
Object.defineProperties( data.creators, {
  coders: {
    value: [ 'Pedro Lustosa' ],
    enumerable: true
  }
} );

/// Propriedades de 'fonts'
Object.defineProperties( data.fonts, {
  defaultFamily: {
    value: 'Source Sans Pro', enumerable: true
  },
  defaultPadding: {
    value: 2, enumerable: true
  }
} );

/// Propriedades de 'colors'
Object.defineProperties( data.colors, {
  red: {
    value: [
      0xe61a1a /* hsl( 0deg, 80%, 50% ) */
    ],
    enumerable: true
  },
  green: {
    value: [
      0x19e619 /* hsl( 120deg, 80%, 50% ) */
    ],
    enumerable: true
  }
} );
