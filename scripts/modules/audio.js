/*** Módulos ***/

import * as m from '../modules.js';

/*** Identificadores ***/

// Arquivos de Aúdio
export var assets = {
  soundTracks: [
    { name: 'the-sea-captain-and-the-mermaid', type: 'audio', src: 'sound-tracks/intro/' }
  ],
  soundEffects: [

  ]
}

/*** Funções ***/

export function init() {
  // Validação do áudio
  if( !me.device.sound ) return console.warn( 'User device does not support audio.' );
  if( !me.audio.init( 'mp3' ) ) return alert( "To listen the game's soundtracks, you must play it in a browser that supports .mp3 files." );

  // Endereço base
  me.loader.setBaseURL( 'audio', m.data.game.url + 'assets/audio/' );

  // Áudio iniciado com sucesso
  return true;
}

export function playIntroTrack() {
  me.audio.play( 'the-sea-captain-and-the-mermaid', false, () => setTimeout( playIntroTrack, 1000 * 60 ) );
}
