/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base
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
    value: function() {
      // Componentes da tela
      var textContainer = this.textContainer = new PIXI.Container(),
          loader = this.loader = new PIXI.Loader();

      // Definição do texto
      var loadingTextStyle = new PIXI.TextStyle( {
            fontFamily: m.data.fonts.defaultFamily, fontSize: 22, padding: m.data.fonts.defaultPadding, fill: 'white'
          } ),
          loadingText = this.loadingText = new PIXI.Text( 'Carregando...', loadingTextStyle ),
          loadingProgress = this.loadingProgress = new PIXI.Text( '0%', loadingTextStyle );

      // Hierarquia da tela
      textContainer.addChild( loadingText, loadingProgress );
      this.addChild( textContainer );

      // Posicionamento dos componentes
      loadingProgress.x = loadingText.width + 15;
      textContainer.position.set( window.innerWidth / 2 - textContainer.width / 2, window.innerHeight / 2 - textContainer.height / 2 );

      // Carregamento de recursos
      loader.add( [ ...m.assets.textureAtlases ] );
      loader.onProgress.add( ( loader ) => loadingProgress.text = loader.progress + '%' );
      loader.load( () => m.screens.change( m.OpeningScreen ) );

      // Objeto agora iniciado
      return this.initialized = true;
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
