// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameContextMenu = function ( config ) {
  // Iniciação de propriedades
  GameContextMenu.init( this );

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = config?.name || this.name;

  /// Opções

  // Configurações do menu de contexto

  /// Geração
  this.beginFill( m.data.colors.white );
  this.drawRoundedRect( 0, 0, 120, 150, 5 );
  this.endFill();

  /// Ocultamento
  this.visible = false;

  // Adiciona evento para reocultamento do menu de contexto
  for( let eventName of [ 'click', 'rightclick' ] ) this.screen.addListener( eventName, this.hide, this );
}

/// Propriedades do construtor
Object.defineProperties( GameContextMenu, {
  // Inicia objeto
  init: {
    value: function( contextMenu ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( contextMenu instanceof GameContextMenu );

      // Atribuição de propriedades iniciais

      /// Nome
      contextMenu.name = m.GameScreen.current.name + '-context-menu';

      /// Tela geradora do menu de contexto
      contextMenu.screen = m.GameScreen.current;

      // Opções do menu de contexto
      contextMenu.options = {};

      /// Exibe menu de contexto
      contextMenu.show = function ( position ) {
        // Posiciona menu

        /// Horizontalmente
        this.position.x = ( this.width < this.screen.width - position.x ) ? position.x : this.screen.width - this.width;

        /// Verticalmente
        this.position.y = ( this.height < this.screen.height - position.y ) ? position.y : this.screen.height - ( this.height + ( this.screen.height - position.y ) );

        // Exibe menu
        this.visible = true;
      }

      /// Oculta menu de contexto
      contextMenu.hide = function () {
        // Não executa função caso menu de contexto já esteja oculto
        if( !this.visible ) return;

        // Reoculta menu de contexto
        this.visible = false;
      }
    },
    enumerable: true
  },
  // Exibe menu de contexto da tela atual
  showContextMenu: {
    value: function ( eventData ) {
      // Não executa função caso tela atual não tenha um menu de contexto
      if( !m.GameScreen.current.contextMenu ) return false;

      // Para caso função tenha sido chamada por evento de clique direito
      if( eventData.type == 'rightclick' ) {
        // Impede exibição do menu de contexto do navegador
        window.addEventListener( 'contextmenu', ( event ) => event.preventDefault(), { once: true } );

        // Impede propagação do evento
        eventData.stopPropagation();
      }

      // Delega exibição do menu de contexto para o da tela atual
      return m.GameScreen.current.contextMenu.show( eventData.data.global );
    },
    enumerable: true
  }
} );

/// Propriedades do protótipo
GameContextMenu.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: GameContextMenu }
} );
