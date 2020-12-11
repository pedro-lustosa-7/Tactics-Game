/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Arquivos de áudio
export var assets = {
  soundTracks: [
    { name: 'the-sea-captain-and-the-mermaid', type: 'audio', src: 'sound-tracks/opening/' }
  ],
  soundEffects: [

  ]
}

// Música da tela de abertura
export var openingTrack = assets.soundTracks[0].name;

// Define se áudio foi carregado com sucesso
export var tracksLoaded = false,
           effectsLoaded = false;

/*** Funções ***/

// Carrega áudio
export function init() {
  // Validação do áudio
  if( !me.device.sound ) return console.warn( 'User device does not support audio.' );
  if( !me.audio.init( 'mp3' ) ) return alert( "To listen the game's audio, you must play it in a browser that supports .mp3 files." );

  // Endereço base
  me.loader.setBaseURL( 'audio', m.data.game.url + 'assets/audio/' );

  // Áudio iniciado com sucesso
  return tracksLoaded = effectsLoaded = true;
}

// Toca música da tela de abertura
export function playOpeningTrack() {
  // Validação da função
  if( !tracksLoaded ) return;

  // if( me.state.isCurrent( me.state.MENU ) ) me.audio.play( openingTrack, false, () => setTimeout( playOpeningTrack, 1000 * 60 ) );
}

// Encerra música da tela de abertura
export function stopOpeningTrack() {
  // Validação da função
  if( !tracksLoaded ) return;

  me.audio.stop( openingTrack );
}
