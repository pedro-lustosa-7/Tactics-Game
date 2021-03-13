// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const data = {};

/// Propriedades iniciais
Object.defineProperties( data, {
  // Criadores do jogo
  creators: {
    value: {
      // Programadores
      coders: [ 'Pedro Lustosa' ]
    },
    enumerable: true
  },
  // Cores usadas pelos objetos gráficos do Pixi
  colors: {
    value: {
      // Brancos
      white: [
        0xe6e6e6 /* hsl( 0deg, 0%, 90% ) */
      ],
      // Vermelhos
      red: [
        0xff0000/* hsl( 0deg, 100%, 50% ) */
      ],
      // Verdes
      green: [
        0x00ff00 /* hsl( 120deg, 100%, 50% ) */
      ],
      // Azúis
      blue: [
        0x0000ff /* hsl( 240deg, 100%, 50% ) */
      ]
    },
    enumerable: true
  }
} );
