/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base do módulo
export const LoadingScreen = new PIXI.Container();

// Propriedades iniciais
Object.defineProperties( LoadingScreen, {
  // Nome do contedor
  name: {
    value: 'loading-screen', enumerable: true
  },
  // Sinaliza se deve ou não chamar seu método init
  initialized: {
    value: false, writable: true, enumerable: true
  },
  // A ser chamado quando for usado pela primeira vez
  init: {
    value: function () {
      // Componentes da tela
      var textContainer = this.textContainer = new PIXI.Container(),
          loader = this.loader = new PIXI.Loader();

      // Definição do texto de carregamento
      var loadingTextStyle = new PIXI.TextStyle( {
            fontFamily: m.data.fonts.defaultFamily, fontSize: 22, padding: m.data.fonts.defaultPadding, fill: 'white'
          } ),
          loadingText = this.loadingText = new PIXI.Text( 'Carregando...', loadingTextStyle ),
          loadingProgress = this.loadingProgress = new PIXI.Text( '0%', loadingTextStyle );

      // Definição do texto de iniciar
      var startTextStyle = new PIXI.TextStyle( {
            fontFamily: m.data.fonts.defaultFamily, fontSize: 26, padding: m.data.fonts.defaultPadding, fill: 'white', fontVariant: 'small-caps'
          } ),
          startText = new PIXI.Text( 'Iniciar', startTextStyle );
      startText.alpha = .25;
      startText.addListener( 'click', () => m.screens.change( m.OpeningScreen ) );

      // Hierarquia da tela
      textContainer.addChild( loadingText, loadingProgress, startText );
      this.addChild( textContainer );

      // Posicionamento dos componentes
      loadingProgress.x = loadingText.width + 15;
      startText.position.set( textContainer.width * .5 - startText.width * .5, loadingProgress.height + 15 );
      textContainer.position.set( window.innerWidth * .5 - textContainer.width * .5, window.innerHeight * .5 - textContainer.height * .5 );

      // Carregamento de aúdio
      for( let audioType in m.assets.audios ) {
        let audioArray = m.assets.audios[audioType];
        if( !( audioArray instanceof Array ) ) continue;
        for( let audio of audioArray ) audio.preload = 'auto';
      }

      // Carregamento de texturas e afins
      loader.add( [ ...m.assets.textureAtlases ] );
      loader.onProgress.add( ( loader ) => loadingProgress.text = loader.progress + '%' );
      loader.load( function () {
        startText.buttonMode = startText.interactive = true;
        startText.alpha = 1;
      } );

      // Objeto agora iniciado
      return this.initialized = true;
    },
    enumerable: true
  },
  // A ser chamado quando se transitar para dentro da tela
  enter: {
    value: function () {

    },
    enumerable: true
  },
  // A ser chamado quando se transitar para fora da tela
  leave: {
    value: function () {

    },
    enumerable: true
  }
} );
