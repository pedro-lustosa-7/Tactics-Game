/*** Módulos ***/

import * as m from './modules.js';

/*** Função de Iniciação ***/

me.device.onReady( function() {
  /*** Identificadores ***/

  m.video.init();

  var audioAssets = m.audio.init() ? m.audio.assets : false;

  me.loader.preload( [ ...audioAssets.soundTracks, ...audioAssets.soundEffects ], initGame );

  function initGame() {
    if( audioAssets ) m.audio.playIntroTrack();
  }
} );
