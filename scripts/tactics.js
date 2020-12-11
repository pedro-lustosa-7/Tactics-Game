/*** Módulos ***/

import * as m from './modules.js';

/*** Função de Iniciação ***/

me.device.onReady( function() {
  // Iniciação da tela de renderização
  if( !m.video.init() ) return;

  // Iniciação do áudio
  m.audio.init();
  if( !m.audio.tracksLoaded ) m.audio.assets.soundTracks = [];
  if( !m.audio.effectsLoaded ) m.audio.assets.soundEffects = [];

  // Carregamento dos recursos
  me.loader.preload(
    [ ...m.audio.assets.soundTracks, ...m.audio.assets.soundEffects ],
    me.state.set.bind( me.state, me.state.MENU, new m.screenOpening(), true )
  );

} );
