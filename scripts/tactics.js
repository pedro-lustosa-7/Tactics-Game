/*** Módulos ***/

import * as m from './modules.js';

/*** Função de Iniciação ***/

me.device.onReady( function() {
  // Iniciação de recursos
  for( let asset of [ m.video, m.audio, m.json ] ) asset['init']();

  // Carregamento de recursos
  me.loader.preload(
    [ ...m.images.assets.spriteSheets, ...m.fonts.assets.sourceSansPro,
      ...m.audio.assets.soundTracks, ...m.audio.assets.soundEffects,
      ...m.json.assets.spriteSheets ],
    setIdentifiers
  );

  // Atribui valores a identificadores previamente declarados
  function setIdentifiers() {
    m.images.loadTextures();
    return setStates();
  }

  // Define os estados do jogo, e transita para o de abertura
  function setStates() {
    // Valores dos estados
    me.state.set( me.state.MENU, new m.OpeningScreen() );

    // Transição para tela de abertura
    me.state.change( me.state.MENU, true );
  }
} );
