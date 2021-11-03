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
  // Cores usadas pelos objetos gráficos do jogo
  colors: {
    value: {
      // Preto puro
      black: 0x000000, // hsl( 0deg, 0%, 0% )
      // Semipreto 1
      semiblack1: 0x333333, // hsl( 0deg, 0%, 20% )
      // Semipreto 2
      semiblack2: 0x4d4d4d, // hsl( 0deg, 0%, 30% )
      // Cinza
      gray: 0x808080, // hsl( 0deg, 0%, 50% )
      // Semibranco 1
      semiwhite1: 0xe6e6e6, // hsl( 0deg, 0%, 90% )
      // Branco puro
      white: 0xe6e6e6, // hsl( 0deg, 0%, 100% )
      // Vermelho
      red: 0xff0000, // hsl( 0deg, 100%, 50% )
      // Bege
      beige: 0xd9bf8c, // hsl( 40deg, 50%, 70% )
      // Amarelo
      yellow: 0xffff00, // hsl( 60deg, 100%, 50% )
      // Verde
      green: 0x00ff00, // hsl( 120deg, 100%, 50% )
      // Azul
      blue: 0x0000ff // hsl( 240deg, 100%, 50% )
    },
    enumerable: true
  },
  // Quantidade de cartas do jogo
  cardsAmount: {
    value: {
      commanders: 0,
      beings: 0,
      equipments: 0,
      magics: 0,
      total: 0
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
