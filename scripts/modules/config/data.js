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
  sourceSansPro: {
    value: {
      family: 'Source Sans Pro',
      names: {
        small: 'Source Sans Pro 11r',
        medium: 'Source Sans Pro 22r',
        large: 'Source Sans Pro 33r'
      }
    },
    enumerable: true
  },
  defaultPadding: {
    value: 2, enumerable: true
  }
} );

/// Propriedades de 'colors'
Object.defineProperties( data.colors, {
  white: {
    value: [
      0xe6e6e6 /* hsl( 0deg, 0%, 90% ) */
    ],
    enumerable: true
  },
  red: {
    value: [
      0xeff0000/* hsl( 0deg, 80%, 50% ) */
    ],
    enumerable: true
  },
  green: {
    value: [
      0x00ff00 /* hsl( 120deg, 80%, 50% ) */
    ],
    enumerable: true
  },
  blue: {
    value: [
      0x0000ff /* hsl( 240deg, 80%, 50% ) */
    ],
    enumerable: true
  }
} );
