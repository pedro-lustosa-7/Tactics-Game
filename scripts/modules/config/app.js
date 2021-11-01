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
  // Medidas padrões do canvas do jogo
  defaultViewSize: {
    value: {
      width: 1920, height: 960
    },
    enumerable: true
  },
  // Modo de layout padrão do jogo
  layoutMode: {
    value: 1, writable: true, enumerable: true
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
    value: ( function () {
      // Identificadores
      var showCardSections = {};

      // Define se por padrão mostra seções de cartas no campo
      showCardSections.field = screen.availWidth >= 1400 && screen.availHeight >= 700 ? true : false;

      // Define se por padrão mostra seções de cartas em róis
      showCardSections.pool = screen.availWidth >= 1900 && screen.availHeight >= 950 ? true : false;

      // Define se por padrão mostra seções de cartas em molduras
      showCardSections.frame = false;

      // Retorna objeto de controle da exibição de seção de cartas
      return showCardSections;
    } )(),
    enumerable: true
  },
  // Inicia Pixi do jogo
  init: {
    value: function () {
      // Validação para execução do jogo

      /// Verifica se tamanho de tela do dispositivo atende requisitos mínimos
      if( screen.availWidth < 1200 || screen.availHeight < 600 ) {
        alert( 'Para jogar este jogo, é preciso o acessar em um dispositivo com pelo menos 1200 píxeis de largura e 600 píxeis de altura disponíveis.' );
        throw new Error( 'User device does not have enough screen size.' );
      }

      /// Verifica se navegador suporta WebGL
      if( !PIXI.utils.isWebGLSupported() ) {
        alert( 'Para jogar este jogo, é preciso o acessar em um navegador que suporte WebGL.' );
        throw new Error( 'User-agent lacks support for WebGL.' );
      }

      // Impede que mensagem sobre as configurações do Pixi seja exibida no console
      PIXI.utils.skipHello();

      // Inicia o Pixi
      app.pixi = new PIXI.Application( {
        view: app.view, width: app.defaultViewSize.width, height: app.defaultViewSize.height, resolution: window.devicePixelRatio, antialias: true
      } );

      // Define largura e altura máximas do canvas
      [ app.view.style.maxWidth, app.view.style.maxHeight ] = [ app.defaultViewSize.width * 1.25 + 'px', app.defaultViewSize.height * 1.25 + 'px' ];

      // Ajusta tamanho do canvas
      app.adjustViewSize();

      // Adiciona evento para ajuste do tamanho do canvas
      window.addEventListener( 'resize', app.adjustViewSize );

      // Concede acesso ao Pixi do jogo em ambiente de desenvolvimento
      if( app.isInDevelopment ) window.pixi = app.pixi;

      // Renderiza primeira tela do jogo
      return m.GameScreen.begin();
    },
    enumerable: true
  },
  // Ajusta tamanho do canvas
  adjustViewSize: {
    value: function () {
      // A partir da relação entre a proporção da janela e do canvas, determina uma medida deste para ser igual a da janela e ajusta sua outra proporcionalmente
      [ app.view.style.width, app.view.style.height ] =
        ( window.innerWidth / window.innerHeight > app.view.width / app.view.height ) ? [ 'auto', '100vh' ] : [ '100vw', 'auto' ];
    },
    enumerable: true
  },
  // Mostra texto suspenso de elemento alvo
  showHoverText: {
    value: function ( eventData ) {
      // Apenas executa função caso alvo tenha um texto suspenso
      if( !this.hoverText ) return false;

      // Programa montagem do texto suspenso
      var buildHoverTextTimeout = setTimeout( buildHoverText, 500, this );

      // Cancela montagem do texto suspenso caso mouse tenha saído do elemento alvo
      this.once( 'mouseout', () => clearTimeout( buildHoverTextTimeout ) );

      // Monta texto suspenso de elemento alvo
      function buildHoverText( element ) {
        // Apenas executa função se elemento alvo não foi destruído
        if( element._destroyed ) return false;

        // Apenas executa função se elemento alvo ainda estiver visível
        for( let target = element; target; target = target.parent )
          if( !target.visible ) return false;

        // Identificadores
        var textContainer = new PIXI.Graphics(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.large.name,
              fontSize: element.hoverTextFontSize ?? -11,
              tint: m.data.colors.black,
              maxWidth: 300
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
          let elementPosition = element.getGlobalPosition(),
              marginY = 4;

          // Posiciona contedor do texto suspenso
          textContainer.position.set(
            ( elementPosition.x + element.width * .5 ) - ( textContainer.width * .5 ), elementPosition.y - ( textContainer.height + marginY )
          );

          // Ajusta posição do contedor do texto suspenso
          positionAdjustment: {
            let containerPosition = textContainer.getGlobalPosition();

            // Para caso contedor do texto suspenso seja horizontalmente truncado pelo início janela
            if( containerPosition.x < m.app.pixi.screen.x ) textContainer.x = m.app.pixi.screen.x

            // Para caso contedor do texto suspenso seja horizontalmente truncado pelo fim janela
            else if( containerPosition.x + textContainer.width > m.app.pixi.screen.width ) textContainer.x = m.app.pixi.screen.width - textContainer.width;

            // Para caso contedor do texto suspenso seja verticalmente truncado pelo início janela
            if( containerPosition.y < m.app.pixi.screen.y ) textContainer.y = elementPosition.y + element.height + marginY;
          }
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
      // Retorna função caso texto suspenso alvo já tenha sido removido
      if( !hoverTextContainer.parent ) return false;

      // Remoção do texto suspenso da tela
      m.GameScreen.current.removeChild( hoverTextContainer );

      // Destruição do texto suspenso
      hoverTextContainer.destroy( { children: true } );
    },
    enumerable: true
  }
} );
