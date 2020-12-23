/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base do módulo
export const openingScreen = new m.GameScreen( 'opening-screen' );

// Propriedades iniciais
Object.defineProperties( openingScreen, {
  init: {
    value: function () {
      // Componentes da tela
      var background = this.background = m.assets.sprites.find( sprite => sprite.name == 'opening-background' ),
          menuContainer = this.menuContainer = new PIXI.Container(),
          soundtrack = this.soundtrack = m.assets.audios.soundTracks.find( soundtrack => soundtrack.dataset.name == 'the-sea-captain-and-the-mermaid' );

      // Definição do texto
      var menuOptions = [ 'Aprender', 'Jogar', 'Baralhos', 'Configurações' ],
          menuTextStyle = new PIXI.TextStyle( {
            fontFamily: m.data.fonts.defaultFamily, fontSize: 38, padding: m.data.fonts.defaultPadding, fill: 'white', dropShadow: true, dropShadowBlur: 3,
            dropShadowDistance: 4
          } );

      for( let i = 0, marginTop = 0; i < menuOptions.length; i++ ) {
        let option = new PIXI.Text( menuOptions[i], menuTextStyle );

        option.buttonMode = option.interactive = true;
        option.y = marginTop;
        marginTop += option.height + 20;

        menuContainer.addChild( option );
      }

      // Hierarquia da tela
      this.addChild( background, menuContainer );

      // Posicionamento dos componentes
      menuContainer.position.set( 40, window.innerHeight * .25 );

      // Chama init do protótipo
      m.GameScreen.prototype.init.call( this );
    },
    enumerable: true
  }
} );
