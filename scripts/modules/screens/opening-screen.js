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
      // Componentes da tela
      this.background = m.assets.sprites.find( sprite => sprite.name == 'opening-background' );
      this.menuContainer = new PIXI.Container();

      // Definição do texto
      var menuOptions = [ 'Tutorial', 'Jogar', 'Baralhos', 'Configurações' ],
          menuTextStyle = new PIXI.TextStyle( {
        fontFamily: 'Source Sans Pro', fontSize: 38, padding: 4, fill: 'white', dropShadow: true, dropShadowBlur: 3, dropShadowDistance: 4
      } );

      for( let i = 0, margin = 0; i < menuOptions.length; i++, margin += 20 + menuTextStyle.fontSize ) {
        let option = new PIXI.Text( menuOptions[i], menuTextStyle );
        option.y = margin;

        this.menuContainer.addChild( option );
      }

      // Posicionamento dos componentes
      this.menuContainer.position.set( 40, window.innerHeight * .25 );

      // Hierarquia da tela
      this.addChild( this.background, this.menuContainer );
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
} );
