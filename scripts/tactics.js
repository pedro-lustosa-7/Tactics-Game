/*** Módulos ***/

import * as m from './modules.js';

/*** Função de Iniciação ***/

( function () {
  // Iniciação do canvas
  m.view.init();

  // Renderiza primeira tela
  m.GameScreen.init();

  // Concede acesso ao Pixi do jogo em ambiente de desenvolvimento
  if( true ) window.pixi = m.data.pixi;
} )();
