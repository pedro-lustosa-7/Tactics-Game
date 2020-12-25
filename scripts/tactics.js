/*** Módulos ***/

import * as m from './modules.js';

/*** Função de Iniciação ***/

( function () {
  // Inicia Pixi do jogo
  m.app.init();

  // Renderiza primeira tela
  m.GameScreen.init();
} )();
