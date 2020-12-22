/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base do módulo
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
    value: function () {
      // Componentes da tela
      var background = this.background = m.assets.sprites.find( sprite => sprite.name == 'opening-background' ),
          menuContainer = this.menuContainer = new PIXI.Container();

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

      // Eventos do aúdio
      var soundtrack = this.soundtrack = m.assets.audios.soundTracks.find( soundtrack => soundtrack.dataset.name == 'the-sea-captain-and-the-mermaid' );
      soundtrack?.addEventListener( 'canplaythrough', OpeningScreen.playSoundtrack.bind( OpeningScreen ) );
      soundtrack?.addEventListener( 'ended', () => setTimeout( OpeningScreen.playSoundtrack.bind( OpeningScreen ), 60000 ) );

      // Objeto agora iniciado
      return this.initialized = true;
    },
    enumerable: true
  },
  // A ser chamado quando se transitar para dentro da tela
  enter: {
    value: function () {
      // Executa música da tela
      this.playSoundtrack();
    },
    enumerable: true
  },
  // A ser chamado quando se transitar para fora da tela
  leave: {
    value: function () {
      // Encerra música da tela
      if( this.soundtrack ) this.soundtrack.currentTime = this.soundtrack.duration - .01;
    },
    enumerable: true
  },
  // Controla execução da música da tela
  playSoundtrack: {
    value: function () {
      if( this.soundtrack?.readyState >= 4 && m.screens.current == this ) this.soundtrack.play();
    },
    enumerable: true
  }
} );
