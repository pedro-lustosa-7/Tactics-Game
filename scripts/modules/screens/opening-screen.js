/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base
export const OpeningScreen = new PIXI.Container();

// Propriedades iniciais
Object.defineProperties( OpeningScreen, {
  // Nome do contedor
  name: {
    value: 'opening-screen', enumerable: true
  },
  // Sinaliza se deve ou não chamar seu método init
  initialized: {
    value: false, writable: true, enumerable: true
  },
  // A ser chamado quando for usado pela primeira vez
  init: {
    value: function() {
      // Identificadores
      this.background = m.assets.sprites.find( sprite => sprite.name == 'opening-background' );

      // Hierarquia da tela
      this.addChild( this.background );
    },
    enumerable: true
  },
  // A ser chamado quando se transitar para dentro da tela
  enter: {
    value: function() {

    },
    enumerable: true
  },
  // A ser chamado quando se transitar para fora da tela
  leave: {
    value: function() {

    },
    enumerable: true
  }
} )
