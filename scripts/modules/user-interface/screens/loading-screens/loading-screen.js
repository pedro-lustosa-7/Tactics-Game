// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const LoadingScreen = function ( config = {} ) {
  // Iniciação de propriedades
  LoadingScreen.init( this );

  // Superconstrutor
  m.GameScreen.call( this, config );

  // Configurações pós-superconstrutor

  /// Eventos

  //// Para configurar entrada da tela
  m.events.screenChangeEnd.enter.add( this, LoadingScreen.setupScreenEntering );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  LoadingScreen.init = function ( loadingScreen ) {
    // Chama 'init' ascendente
    m.GameScreen.init( loadingScreen );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( loadingScreen instanceof LoadingScreen );

    // Carrega dados de localização da tela de carregamento
    let loadingScreenTexts = m.languages.components.loadingScreen();

    // Atribuição de propriedades iniciais

    /// Nome
    loadingScreen.name = 'loading-screen';

    /// Carregador de ativos
    loadingScreen.loader = new PIXI.Loader();

    /// Contedor do texto de carregamento
    loadingScreen.loadingTextContainer = new PIXI.Container();

    /// Texto de carregamento
    ( function () {
      // Estilo de texto
      var loadingTextStyle = new PIXI.TextStyle( {
            fontFamily: m.assets.fonts.sourceSansPro.default.name, fontSize: 22, padding: m.assets.fonts.padding, fill: 'white'
          } );

      // Definição do texto de carregamento
      loadingScreen.loadingText = new PIXI.Text( loadingScreenTexts.loading, loadingTextStyle );

      // Definição do texto de progresso
      loadingScreen.loadingProgress = new PIXI.Text( '0%', loadingTextStyle );
    } )();

    /// Texto de iniciar
    loadingScreen.startText = ( function () {
      // Estilo de texto
      var startTextStyle = new PIXI.TextStyle( {
            fontFamily: m.assets.fonts.sourceSansPro.default.name, fontSize: 26, padding: m.assets.fonts.padding, fill: 'white', fontVariant: 'small-caps'
          } );

      // Retorna texto de iniciar
      return new PIXI.Text( loadingScreenTexts.start, startTextStyle );
    } )();
  }
}

/// Propriedades do protótipo
LoadingScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: LoadingScreen }
} );

// Métodos não configuráveis de 'LoadingScreen'
Object.defineProperties( LoadingScreen, {
  // Configura entrada da tela
  setupScreenEntering: {
    value: function () {
      // Identificadores
      var { loader, loadingTextContainer, loadingText, loadingProgress, startText } = this;

      // Inserção de elementos

      /// Contedor do texto de carregamento
      loadingTextContainer.addChild( loadingText, loadingProgress, startText );

      /// Tela de carregamento
      this.addChild( loadingTextContainer );

      // Transparência do texto de iniciar
      startText.alpha = .25;

      // Posicionamento dos componentes

      /// Indicador de progressão
      loadingProgress.x = loadingText.width + 15;

      /// Texto de iniciar
      startText.position.set( loadingTextContainer.width * .5 - startText.width * .5, loadingProgress.height + 15 );

      /// Contedor dos textos
      loadingTextContainer.position.set(
        m.app.pixi.screen.width * .5 - loadingTextContainer.width * .5, m.app.pixi.screen.height * .5 - loadingTextContainer.height * .5
      );

      // Eventos

      /// Para mudança de tela
      startText.addListener( 'click', function() {
        // Emissão do som de avançar
        m.assets.audios.soundEffects[ 'click-next' ].play();

        // Mudança da tela
        m.GameScreen.change( new m.OpeningScreen() );
      } );

      /// Para atualizar indicador de progressão do carregamento
      loader.onProgress.add( ( loader ) => loadingProgress.text = loader.progress + '%' );

      // Definição de ativos a serem carregados

      /// Áudio
      for( let audioType of [ 'soundTracks', 'soundEffects' ] ) {
        // Define pré-carregamento dos áudios
        for( let audio in m.assets.audios[ audioType ] ) m.assets.audios[ audioType ][ audio ].preload = 'auto';
      }

      /// Texturas
      loader.add( [ ...m.assets.textureAtlases ] );

      /// Fontes
      for( let size in m.assets.fonts.sourceSansPro ) loader.add( m.assets.fonts.sourceSansPro[ size ].file );

      // Realização do carregamento de ativos
      loader.load( function () {
        // Inicia usuário do jogo
        m.GameUser.current = new m.GameUser();

        // Caso ambiente seja o de desenvolvimento, salva usuário do jogo em um identificador global
        if( m.app.isInDevelopment ) window.gameUser = m.GameUser.current;

        // Atualiza transparência do texto de iniciar
        startText.alpha = 1;

        // Permite que texto de iniciar execute evento de mudança de tela
        startText.buttonMode = startText.interactive = true;
      } );
    }
  }
} );
