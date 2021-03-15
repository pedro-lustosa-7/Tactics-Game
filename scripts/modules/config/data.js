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
  // Monta seção renderizável informando criador de uma imagem
  buildArtistInfo: {
    value: function ( imageName, imageType = 'illustrations' ) {
      // Identificadores
      var artistContainer = new PIXI.Container(),
          textStyle = {
            fontName: m.assets.fonts.sourceSansPro.names.medium, fontSize: -16
          },
          imageArtist = '',
          artistNames = Object.keys( this.creators.artists );

      // Itera por nome de artistas
      for( let name of artistNames ) {
        // Captura artista de 'imageName'
        if( this.creators.artists[ name ][ imageType ].includes( imageName ) ) {
          imageArtist = name;
          break;
        }
      }

      // Inserção do texto sobre artista da imagem
      artistContainer.addChild( new PIXI.BitmapText( `Imagem feita por ${ imageArtist }`, textStyle ) );

      // Retorna contedor do artista
      return artistContainer;
    },
    enumerable: true
  }
} );
