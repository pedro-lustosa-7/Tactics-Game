/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base
export var view = {
  // Tela de renderização
  self: document.getElementById( 'game-screen' ),

  // Carrega tela de renderização
  init: function() {
    // Validação da função
    if( !PIXI.utils.isWebGLSupported() ) {
      alert( 'To play this game, you must be in a browser that supports WebGL.' );
      throw new Error( 'User-agent lacks support for WebGL.' );
    }

    // Iniciação da tela de renderização
    PIXI.utils.skipHello();
    return m.data.pixi = new PIXI.Application( config );
  }
}

// Configurações da tela de renderização
var config = {
  width: 1920, height: 1080, view: view.self, resizeTo: window, antialias: true
}
