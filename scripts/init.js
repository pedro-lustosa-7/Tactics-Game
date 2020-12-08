/*** Módulos ***/

import * as m from './main.js';

/*** Função de Iniciação ***/

( function () {
  /*** Identificadores ***/

  var audioAssets = m.audio.init() ? m.audio.assets : false;

  me.loader.preload( [ ...audioAssets.soundTracks, ...audioAssets.soundEffects ], initGame );

  function initGame() {
    if( audioAssets ) audio.playIntroTrack();
  }
} )()
