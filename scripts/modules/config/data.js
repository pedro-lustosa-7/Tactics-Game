// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const data = {};

/// Propriedades iniciais
defineProperties: {
  // Criadores do jogo
  data.creators = {
    // Programadores
    coders: [
      { name: 'Pedro Lustosa' }
    ],
    // Artistas
    artists: []
  };

  // Cores usadas pelos objetos gráficos do jogo
  data.colors = {
    // Preto
    black: 0x000000, // hsl( 0deg, 0%, 0% )
    // Semipreto 1
    semiblack1: 0x333333, // hsl( 0deg, 0%, 20% )
    // Semipreto 2
    semiblack2: 0x4d4d4d, // hsl( 0deg, 0%, 30% )
    // Cinza
    gray: 0x808080, // hsl( 0deg, 0%, 50% )
    // Branco
    white: 0xffffff, // hsl( 0deg, 0%, 100% )
    // Semibranco 1
    semiwhite1: 0xe6e6e6, // hsl( 0deg, 0%, 90% )
    // Vermelho
    red: 0xff0000, // hsl( 0deg, 100%, 50% )
    // Vermelho claro
    lightRed: 0xff6666, // hsl( 0deg, 100%, 70% )
    // Vermelho desbotado
    fadedRed: 0xe06c6c, // hsl( 0deg, 65%, 65% )
    // Vermelho escuro
    darkRed: 0xb30000, // hsl( 0deg, 100%, 35% )
    // Vermelho escuro vinho
    darkWineRed: 0x790606, // hsl( 0deg, 90%, 25% )
    // Bege
    beige: 0xd9bf8c, // hsl( 40deg, 50%, 70% )
    // Amarelo
    yellow: 0xffff00, // hsl( 60deg, 100%, 50% )
    // Verde
    green: 0x00ff00, // hsl( 120deg, 100%, 50% )
    // Verde claro
    lightGreen: 0x66ff66, // hsl( 120deg, 100%, 70% )
    // Verde escuro
    darkGreen: 0x008000, // hsl( 120deg, 100%, 25% )
    // Verde escuro desbotado
    darkFadedGreen: 0x364936, // hsl( 120deg, 15%, 25% )
    // Azul
    blue: 0x0000ff, // hsl( 240deg, 100%, 50% )
    // Azul escuro
    darkBlue: 0x000099, // hsl( 240deg, 100%, 30% )
    // Azul escuro desbotado
    darkFadedBlue: 0x363663 // hsl( 240deg, 30%, 30% )
  };

  // Cartas do jogo
  data.cards = {
    commanders: [],
    creatures: [],
    equipments: [],
    magics: []
  };

  // Retorna nome do artista de uma imagem
  data.getImageArtist = function ( imageName, imageType = 'illustrations' ) {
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
  }
}
