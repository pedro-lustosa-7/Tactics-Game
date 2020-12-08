/*** Importações ***/

import * as audio from './modules/audio.js';

/*** Função de Iniciação ***/

( function () {
  /*** Identificadores ***/

  var audioAssets = audio.init() ? audio.assets : false;

  me.loader.preload( [ ...audioAssets.soundTracks, ...audioAssets.soundEffects ], initGame );

  function initGame() {
    if( audioAssets ) audio.playIntroTrack();
  }
} )()
