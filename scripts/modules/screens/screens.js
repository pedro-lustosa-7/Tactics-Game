/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base
export const screens = {};

// Propriedades iniciais
Object.defineProperties( screens, {
  // Retorna tela atual
  current: {
    value: null, writable: true, enumerable: true
  },
  // Inicia objeto
  init: {
    value: function() {
      // Identificadores
      var firstScreen = m.OpeningScreen;

      // Transita para tela inicial
      firstScreen.init();
      firstScreen.enter();
      m.data.pixi.stage.addChild( firstScreen );

      // Captura da tela inicial
      this.current = firstScreen;
    },
    enumerable: true
  },
  // Muda tela para uma nova
  change: {
    value: function( newScreen ) {
      // Verifica se nova tela já é tela atual
      if( this.current == newScreen ) return console.warn( `Current screen already is ${ newScreen.name }.` );

      // Verifica se já executou inicialização da nova tela
      if( !newScreen.initialized ) newScreen.init();

      // Sai de tela atual
      this.current.leave();
      m.data.pixi.stage.removeChild( this.current );

      // Entra na nova tela
      newScreen.enter();
      m.data.pixi.stage.addChild( newScreen );

      // Atualiza tela atual
      this.current = newScreen;
    },
    enumerable: true
  }
} )
