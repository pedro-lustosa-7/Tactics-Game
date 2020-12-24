/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Verifica se áudio deve ser carregado
const loadAudio = ( function() {
  var audioSample = document.querySelector( 'audio[data-type]' );

  if( !audioSample.canPlayType( 'audio/mpeg' ) ) return alert( 'Para escutar o áudio deste jogo, é preciso o jogar em um navegador que suporte mp3.' );
  // if( true ) return false;

  return true;
} )();

// Base do módulo
export const assets = {};

// Propriedades iniciais
Object.defineProperties( assets, {
  // Atlas de texturas
  textureAtlases: {
    value: ( function () {
      var textureAtlases = [];
      for( let i = 1, textureAtlas = {}; i <= 1; i++ ) {
        textureAtlas.name = `sprite-sheet-${i}`;
        textureAtlas.url = m.uri.game.textureAtlases + textureAtlas.name + '.json';
        textureAtlas.onComplete = setSprites;
        textureAtlases.push( textureAtlas );
      }
      return textureAtlases;
    } )(),
    enumerable: true
  },
  // Sprites
  sprites: {
    value: [], enumerable: true
  },
  // Áudios
  audios: {
    value: {}, enumerable: true
  }
} );

// Propriedades de audios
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

/*** Funções ***/

// Define sprites
function setSprites( resource ) {
  var textures = resource.textures;

  for( let texture in textures ) {
    let sprite = new PIXI.Sprite( textures[texture] );
    sprite.name = texture;
    assets.sprites.push( sprite );
  }
}
