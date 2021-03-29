// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const app = {};

/// Propriedades iniciais
Object.defineProperties( app, {
  // Canvas do jogo
  view: {
    value: document.getElementById( 'game-canvas' ), enumerable: true
  },
  // Medidas da tela do jogo
  canvasSize: {
    value: ( function () {
      return { width: 1920, height: 960 };
    } )(),
    enumerable: true
  },
  // Identifica se jogo está em ambiente de desenvolvimento
  isInDevelopment: {
    value: ( function () {
      return true;
    } )(),
    enumerable: true
  },
  // Controla exibição das seções de cartas
  showCardSections: {
    value: {
      field: true, pool: true, frame: false
    },
    enumerable: true
  },
  // Inicia Pixi do jogo
  init: {
    value: function () {
      // Validação para execução do jogo
      if( !PIXI.utils.isWebGLSupported() ) {
        alert( 'Para jogar este jogo, é preciso o acessar por um navegador que suporte WebGL.' );
        throw new Error( 'User-agent lacks support for WebGL.' );
      }

      // Impede que mensagem sobre as configurações do Pixi seja exibida no console
      PIXI.utils.skipHello();

      // Inicia o Pixi
      var pixiApp = new PIXI.Application( {
        view: app.view, width: app.canvasSize.width, height: app.canvasSize.height, resolution: window.devicePixelRatio, antialias: true
      } );

      // Captura propriedades convenientes do Pixi
      [ app.stage, app.ticker, app.screen ] = [ pixiApp.stage, pixiApp.ticker, pixiApp.screen ];

      // Concede acesso ao Pixi do jogo em ambiente de desenvolvimento
      if( app.isInDevelopment ) window.app = pixiApp;

      // Renderiza primeira tela do jogo
      return m.GameScreen.init();
    },
    enumerable: true
  },
  // Mostra texto suspenso de elemento alvo
  showHoverText: {
    value: function ( eventData ) {
      // Apenas executa função caso alvo tenha um texto suspenso
      if( !this.hoverText ) return false;

      // Programa montagem do texto suspenso
      var buildHoverTextTimeout = setTimeout( buildHoverText, 600, this );

      // Cancela montagem do texto suspenso caso mouse tenha saído do elemento alvo
      this.once( 'mouseout', () => clearTimeout( buildHoverTextTimeout ) );

      // Monta texto suspenso de elemento alvo
      function buildHoverText( element ) {
        // Identificadores
        var textContainer = new PIXI.Graphics(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.name, fontSize: -11, tint: m.data.colors.black
            },
            hoverText = new PIXI.BitmapText( element.hoverText, textStyle );

        // Nomeação do contedor do texto suspenso
        textContainer.name = element.hoverTextName || 'hover-text';

        // Inserção de elementos

        /// Do texto suspenso em seu contedor
        textContainer.addChild( hoverText );

        /// Do contedor do texto suspenso na tela atual
        m.GameScreen.current.addChild( textContainer );

        // Geração do plano de fundo do contedor
        textContainer.beginFill( m.data.colors.beige );
        textContainer.drawRect( 0, 0, textContainer.width + 8, textContainer.height + 4 );
        textContainer.endFill();

        // Posicionamentos

        /// Do texto
        hoverText.position.set( textContainer.width * .5 - hoverText.width * .5, textContainer.height * .5 - hoverText.height * .5 );

        /// Do contedor
        textContainerPosition: {
          // Captura coordernadas globais de elemento detentor do texto suspenso
          let globalPosition = element.getGlobalPosition();

          // Posiciona contedor do texto suspenso
          textContainer.position.set( globalPosition.x - textContainer.width * .5, globalPosition.y - ( textContainer.height + 4 ) );
        }

        // Evento para retirada do texto suspenso
        element.once( 'mouseout', app.removeHoverText.bind( app, textContainer ) );

        // Retorna contedor do texto suspenso
        return textContainer;
      }
    },
    enumerable: true
  },
  // Remove texto suspenso alvo
  removeHoverText: {
    value: function ( hoverTextContainer ) {
      // Remoção do texto suspenso da tela
      m.GameScreen.current.removeChild( hoverTextContainer );

      // Destruição do texto suspenso
      hoverTextContainer.destroy( true );
    },
    enumerable: true
  }
} );
