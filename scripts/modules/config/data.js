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
      coders: [ 'Pedro Lustosa' ],
      // Artistas
      artists: {}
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
  },
  // Retorna nome do artista de uma imagem
  getImageArtist: {
    value: function ( imageName, imageType = 'illustrations' ) {
      // Identificadores
      var [ imageArtist, artistNames ] = [ '', Object.keys( this.creators.artists ) ];

      // Itera por nome de artistas
      for( let name of artistNames ) {
        // Captura artista de 'imageName'
        if( this.creators.artists[ name ][ imageType ].includes( imageName ) ) {
          imageArtist = name;
          break;
        }
      }

      // Retorna nome do artista
      return imageArtist;
    },
    enumerable: true
  }
} );
