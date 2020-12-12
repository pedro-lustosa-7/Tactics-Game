/*** Módulos ***/

import * as m from './modules.js';

/*** Função de Iniciação ***/

me.device.onReady( function() {
  // Iniciação de recursos
  for( let asset of [ m.video, m.images, m.audio, m.json ] ) asset['init']();

  // Carregamento de recursos
  me.loader.preload(
    [ ...m.images.assets.spriteSheets,
      ...m.audio.assets.soundTracks, ...m.audio.assets.soundEffects,
      ...m.json.assets.spriteSheets ],
    assignValues
  );

  // Define valores de identificadores
  function assignValues() {
    // Valores de imagens
    m.images.assignValues();

    // Valores de estados
    me.state.set( me.state.MENU, new m.OpeningScreen() );

    // Transição para tela de abertura
    me.state.change( me.state.MENU, true );
  }
} );
