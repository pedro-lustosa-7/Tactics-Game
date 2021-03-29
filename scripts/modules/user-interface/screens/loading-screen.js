// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const loadingScreen = new m.GameScreen();

/// Propriedades iniciais
Object.defineProperties( loadingScreen, {
  name: {
    value: 'loading-screen', enumerable: true
  },
  init: {
    value: function () {
      // Componentes da tela
      var loader = this.loader = new PIXI.Loader(),
          textContainer = this.textContainer = new PIXI.Container();

      // Definição do texto de carregamento
      var loadingTextStyle = new PIXI.TextStyle( {
            fontFamily: m.assets.fonts.sourceSansPro.name, fontSize: 22, padding: m.assets.fonts.padding, fill: 'white'
          } ),
          loadingText = this.loadingText = new PIXI.Text( 'Carregando...', loadingTextStyle ),
          loadingProgress = this.loadingProgress = new PIXI.Text( '0%', loadingTextStyle );

      // Definição do texto de iniciar
      var startTextStyle = new PIXI.TextStyle( {
            fontFamily: m.assets.fonts.sourceSansPro.name, fontSize: 26, padding: m.assets.fonts.padding, fill: 'white', fontVariant: 'small-caps'
          } ),
          startText = new PIXI.Text( 'Iniciar', startTextStyle );
      startText.alpha = .25;
      startText.addListener( 'click', () => m.GameScreen.change( m.openingScreen ) );

      // Hierarquia da tela
      textContainer.addChild( loadingText, loadingProgress, startText );
      this.addChild( textContainer );

      // Posicionamento dos componentes
      loadingProgress.x = loadingText.width + 15;
      startText.position.set( textContainer.width * .5 - startText.width * .5, loadingProgress.height + 15 );
      textContainer.position.set( m.app.pixi.screen.width * .5 - textContainer.width * .5, m.app.pixi.screen.height * .5 - textContainer.height * .5 );

      // Carregamento de aúdio
      for( let audioType in m.assets.audios ) {
        let audioArray = m.assets.audios[audioType];
        if( !( audioArray instanceof Array ) ) continue;
        for( let audio of audioArray ) audio.preload = 'auto';
      }

      // Carregamento de texturas e afins
      loader.add( [ ...m.assets.textureAtlases, m.assets.fonts.sourceSansPro.file ] );
      loader.onProgress.add( ( loader ) => loadingProgress.text = loader.progress + '%' );
      loader.load( function () {
        startText.buttonMode = startText.interactive = true;
        startText.alpha = 1;
      } );

      // Chama homônimo do protótipo
      m.GameScreen.prototype.init.call( this );
    },
    enumerable: true
  }
} );
