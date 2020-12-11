/*** Módulos ***/

import * as m from './modules.js';

/*** Função de Iniciação ***/

me.device.onReady( function() {
  // Iniciação da tela de renderização
  if( !m.video.init() ) return;

  // Iniciação das imagens
  m.images.init();

  // Iniciação do áudio
  m.audio.init();
  if( !m.audio.tracksLoaded ) m.audio.assets.soundTracks = [];
  if( !m.audio.effectsLoaded ) m.audio.assets.soundEffects = [];

  // Carregamento dos recursos
  me.loader.preload(
    [ ...m.images.assets.backgrounds,
      ...m.audio.assets.soundTracks, ...m.audio.assets.soundEffects ],
      setInitObjects
  );

  // Define objetos iniciais
  function setInitObjects() {
    // Atribuição de valor a identificadores de imagens
    m.images.setObjects();

    // Transição para tela de abertura
    me.state.set( me.state.MENU, new m.OpeningScreen(), true );
  }
} );
