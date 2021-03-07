// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Verifica se áudio deve ser carregado
const loadAudio = ( function() {
  var audioSample = document.querySelector( 'audio[data-type]' );

  if( !audioSample.canPlayType( 'audio/mpeg' ) ) return alert( 'Para escutar o áudio deste jogo, é preciso o jogar em um navegador que suporte mp3.' );
  // if( true ) return false;

  return true;
} )();

/// Base do módulo
export const assets = {};

/// Propriedades iniciais
Object.defineProperties( assets, {
  // Atlas de texturas
  textureAtlases: {
    value: ( function () {
      // Identificadores
      var textureAtlases = [];

      // Itera por atlas de texturas
      for( let i = 1; i <= 2; i++ ) {
        let textureAtlas = {};

        textureAtlas.name = `sprite-sheet-${i}`;
        textureAtlas.url = m.uri.game.textureAtlases + textureAtlas.name + '.json';

        textureAtlases.push( textureAtlas );
      }

      // Retorna conjunto de atlas de texturas
      return textureAtlases;
    } )(),
    enumerable: true
  },
  // Fontes
  fonts: {
    value: {}, enumerable: true
  },
  // Áudios
  audios: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'fonts'
Object.defineProperties( assets.fonts, {
  sourceSansPro: {
    value: [
      m.uri.game.fonts + 'source-sans-pro/source-sans-pro-11r.fnt',
      m.uri.game.fonts + 'source-sans-pro/source-sans-pro-22r.fnt',
      m.uri.game.fonts + 'source-sans-pro/source-sans-pro-33r.fnt'
    ],
    enumerable: true
  }
} );

/// Propriedades de 'audios'
Object.defineProperties( assets.audios, {
  soundTracks: {
    value: ( function () {
      if( !loadAudio ) return [];

      var soundTracks = Array.from( document.querySelectorAll( 'audio[data-type="track"]' ) );
      for( let soundTrack of soundTracks ) soundTrack.volume = .25;

      return soundTracks;
    } )(),
    enumerable: true
  },
  soundEffects: {
    value: ( function () {
      if( !loadAudio ) return [];

      var soundEffects = Array.from( document.querySelectorAll( 'audio[data-type="effect"]' ) );
      for( let soundEffect of soundEffects ) soundEffect.volume = .1;

      return soundEffects;
    } )(),
    enumerable: true
  }
} );
