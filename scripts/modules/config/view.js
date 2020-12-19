/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base
export const view = {};

// Propriedades iniciais
Object.defineProperties( view, {
  // Tela de renderização
  self: {
    value: document.getElementById( 'game-screen' ), enumerable: true
  },
  // Carrega tela de renderização
  init: {
    value: function() {
      // Validação da função
      if( !PIXI.utils.isWebGLSupported() ) {
        alert( 'To play this game, you must be in a browser that supports WebGL.' );
        throw new Error( 'User-agent lacks support for WebGL.' );
      }

      // Iniciação da tela de renderização
      PIXI.utils.skipHello();

      return Object.defineProperty( m.data, 'pixi', {
        value: new PIXI.Application( config ), enumerable: true
      } );
    },
    enumerable: true
  }
} );

// Configurações da tela de renderização
var config = {
  width: 1920, height: 1080, view: view.self, resizeTo: window, antialias: true
}
