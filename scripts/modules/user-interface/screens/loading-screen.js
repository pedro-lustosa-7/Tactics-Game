// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const loadingScreen = new m.GameScreen();

/// Propriedades iniciais
Object.defineProperties( loadingScreen, {
  // Nome
  name: {
    value: 'loading-screen', enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function () {
      // Componentes principais da tela
      var loader = this.loader = new PIXI.Loader(),
          textContainer = this.textContainer = this.addChild( new PIXI.Container() );

      // Texto de carregamento
      var loadingTextStyle = new PIXI.TextStyle( {
            fontFamily: m.assets.fonts.sourceSansPro.default.name, fontSize: 22, padding: m.assets.fonts.padding, fill: 'white'
          } ),
          loadingText = this.loadingText = textContainer.addChild( new PIXI.Text( 'Carregando...', loadingTextStyle ) ),
          loadingProgress = this.loadingProgress = textContainer.addChild( new PIXI.Text( '0%', loadingTextStyle ) );

      // Texto de iniciar
      var startTextStyle = new PIXI.TextStyle( {
            fontFamily: m.assets.fonts.sourceSansPro.default.name, fontSize: 26, padding: m.assets.fonts.padding, fill: 'white', fontVariant: 'small-caps'
          } ),
          startText = textContainer.addChild( new PIXI.Text( 'Iniciar', startTextStyle ) );

      // Configurações do texto de iniciar

      /// Transparência
      startText.alpha = .25;

      /// Evento para mudança de tela
      startText.addListener( 'click', () => m.GameScreen.change( m.openingScreen ) );

      // Posicionamento dos componentes

      /// Indicador de progressão
      loadingProgress.x = loadingText.width + 15;

      /// Texto de iniciar
      startText.position.set( textContainer.width * .5 - startText.width * .5, loadingProgress.height + 15 );

      /// Contedor dos textos
      textContainer.position.set( m.app.pixi.screen.width * .5 - textContainer.width * .5, m.app.pixi.screen.height * .5 - textContainer.height * .5 );

      // Carregamentos

      /// Áudio
      for( let audioType of [ 'soundTracks', 'soundEffects' ] ) {
        // Identificadores
        let audioArray = m.assets.audios[audioType];

        // Define pré-carregamento dos áudios
        for( let audio of audioArray ) audio.preload = 'auto';
      }

      /// Texturas
      loader.add( [ ...m.assets.textureAtlases ] );

      /// Fontes
      for( let size in m.assets.fonts.sourceSansPro ) loader.add( m.assets.fonts.sourceSansPro[ size ].file );

      // Evento para atualizar indicador de progressão do carregamento
      loader.onProgress.add( ( loader ) => loadingProgress.text = loader.progress + '%' );

      // Realiza carregamento dos ativos
      loader.load( function () {
        // Atualiza transparência do texto de iniciar
        startText.alpha = 1;

        // Permite que texto de iniciar execute evento de mudança de tela
        startText.buttonMode = startText.interactive = true;
      } );

      // Chama homônimo do protótipo
      m.GameScreen.prototype.init.call( this );
    },
    enumerable: true
  }
} );
