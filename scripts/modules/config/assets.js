// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Verifica se áudio deve ser carregado
const loadAudio = ( function() {
  // Captura um elemento de áudio, a servir de teste
  var audioSample = document.querySelector( 'audio[data-type]' );

  // Caso navegador não suporte mp3, desabilita carregamento de áudio
  if( !audioSample.canPlayType( 'audio/mpeg' ) ) return alert( 'Para escutar o áudio deste jogo, é preciso o jogar em um navegador que suporte mp3.' );

  // Permite carregamento de áudio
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

      // Define atlas de texturas existentes
      for( let i = 1; i <= 2; i++ ) {
        let textureAtlas = {};

        // Configurações do atlas de textura alvo

        /// Nome
        textureAtlas.name = `sprite-sheet-${i}`;

        /// Endereço
        textureAtlas.url = m.uri.game.textureAtlases + textureAtlas.name + '.json';

        // Inseri atlas alvo no conjunto de atlas de texturas
        textureAtlases.push( textureAtlas );
      }

      // Retorna conjunto de atlas de texturas
      return textureAtlases;
    } )(),
    enumerable: true
  },
  // Ícones
  icons: {
    value: {}, enumerable: true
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
  // Músicas
  soundTracks: {
    value: ( function () {
      // Caso áudio esteja desabilitado, não captura nenhum áudio
      if( !loadAudio ) return [];

      // Captura elementos <audio> de músicas
      var soundTracks = Array.from( document.querySelectorAll( 'audio[data-type="track"]' ) );

      // Atribui a tipo de áudio seu volume padrão
      for( let soundTrack of soundTracks ) soundTrack.volume = .25;

      // Retorna áudios capturados
      return soundTracks;
    } )(),
    enumerable: true
  },
  // Efeitos sonoros
  soundEffects: {
    value: ( function () {
      // Caso áudio esteja desabilitado, não captura nenhum áudio
      if( !loadAudio ) return [];

      // Captura elementos <audio> de efeitos sonoros
      var soundEffects = Array.from( document.querySelectorAll( 'audio[data-type="effect"]' ) );

      // Atribui a tipo de áudio seu volume padrão
      for( let soundEffect of soundEffects ) soundEffect.volume = .1;

      // Retorna áudios capturados
      return soundEffects;
    } )(),
    enumerable: true
  }
} );
