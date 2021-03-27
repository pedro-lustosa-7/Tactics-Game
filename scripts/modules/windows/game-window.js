// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const gameWindow = {};

/// Propriedades iniciais
Object.defineProperties( gameWindow, {
  // Retorna se código está em ambiente de desenvolvimento
  developmentEnv: {
    value: ( function () {
      return true;
    } )(),
    enumerable: true
  },
  // Controla exibição do menu de contexto do navegador
  disableBrowserContextMenu: {
    value: false, writable: true, enumerable: true
  },
  // Controla exibição das seções de cartas
  showCardSections: {
    value: {
      field: true, pool: true, frame: false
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
        element.once( 'mouseout', function () {
          // Remoção do contedor da tela
          m.GameScreen.current.removeChild( textContainer );

          // Destruição do contedor
          textContainer.destroy( true );
        } );

        // Retorna contedor do texto suspenso
        return textContainer;
      }
    },
    enumerable: true
  }
} );

// Eventos globais
window.addEventListener( 'contextmenu', disableContextMenu );

// Funções

/// Desabilita exibição do menu de contexto do navegador em momentos pedidos pelo jogo
function disableContextMenu( event ) {
  if( !gameWindow.disableBrowserContextMenu ) return;

  gameWindow.disableBrowserContextMenu = false;
  event.preventDefault();
};
