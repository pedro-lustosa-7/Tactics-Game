// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const data = {};

/// Propriedades iniciais
Object.defineProperties( data, {
  // Criadores do jogo
  creators: {
    value: {}, enumerable: true
  },
  // Dados de fontes
  fonts: {
    value: {}, enumerable: true
  },
  // Cores usadas pelos objetos gráficos do Pixi
  colors: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'creators'
Object.defineProperties( data.creators, {
  // Programadores
  coders: {
    value: [ 'Pedro Lustosa' ],
    enumerable: true
  }
} );

/// Propriedades de 'fonts'
Object.defineProperties( data.fonts, {
  // Source Sans Pro
  sourceSansPro: {
    value: {
      // Família da fonte
      family: 'Source Sans Pro',
      // Nomes das fontes de bitmap
      names: {
        small: 'Source Sans Pro 11r',
        medium: 'Source Sans Pro 22r',
        large: 'Source Sans Pro 33r'
      }
    },
    enumerable: true
  },
  // Preenchimento extra padrão nas extremidades de fontes
  padding: {
    value: 2, enumerable: true
  }
} );

/// Propriedades de 'colors'
Object.defineProperties( data.colors, {
  // Brancos
  white: {
    value: [
      0xe6e6e6 /* hsl( 0deg, 0%, 90% ) */
    ],
    enumerable: true
  },
  // Vermelhos
  red: {
    value: [
      0xff0000/* hsl( 0deg, 100%, 50% ) */
    ],
    enumerable: true
  },
  // Verdes
  green: {
    value: [
      0x00ff00 /* hsl( 120deg, 100%, 50% ) */
    ],
    enumerable: true
  },
  // Azúis
  blue: {
    value: [
      0x0000ff /* hsl( 240deg, 100%, 50% ) */
    ],
    enumerable: true
  }
} );
