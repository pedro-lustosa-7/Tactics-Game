// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionsMenu = function ( config = {} ) {
  // Iniciação de propriedades
  ActionsMenu.init( this );

  // Identificadores
  var { name, actions } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( actions.length );
    m.oAssert( actions.every( action => action instanceof m.GameAction ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do nome
  if( name ) this.name = name.endsWith( '-' + this.name ) ? name : name + '-' + this.name;

  /// Conteúdo do menu
  menuContent: {

  }

  /// Formatação do menu
  menuStyle: {

  }

  /// Interatividade do menu
  menuInteraction: {

  }

  // Configurações do menu de ações

  /// Geração
  // this.beginFill( m.data.colors.white );
  // this.drawRoundedRect( 0, 0, 120, 150, 5 );
  // this.endFill();
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionsMenu.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof ActionsMenu );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'actions-menu';

    // Ações do menu
    component.actions = {};

    /// Exibe menu de ações
    component.show = function ( position ) {
      // Posiciona menu

      /// Horizontalmente
      this.position.x = ( this.width < m.GameScreen.current.width - position.x ) ?
        position.x : m.GameScreen.current.width - this.width;

      /// Verticalmente
      this.position.y = ( this.height < m.GameScreen.current.height - position.y ) ?
        position.y : m.GameScreen.current.height - ( this.height + ( m.GameScreen.current.height - position.y ) );

      // Exibe menu
      this.visible = true;
    }

    /// Oculta menu de ações
    component.hide = function () {
      // Não executa função caso menu de ações já esteja oculto
      if( !this.visible ) return;

      // Reoculta menu de ações
      this.visible = false;
    }
  }

  // Monta menu de ações
  ActionsMenu.build = function ( eventData ) {
    // Identificadores
    var { target: card, type: eventType } = eventData;

    // Não executa função caso não haja uma partida atual
    if( !m.GameMatch.current ) return;

    // Para caso função tenha sido chamada por evento de clique secundário
    if( eventType == 'rightclick' ) {
      // Impede exibição do menu de contexto do navegador
      window.addEventListener( 'contextmenu', ( event ) => event.preventDefault(), { once: true } );

      // Impede propagação do evento
      eventData.stopPropagation();
    }

    // Não continua função caso carta alvo não tenha ações
    if( !card.actions.length ) return;

    // Monta menu de ações da carta alvo
    return new ActionsMenu( {
      name: card.name,
      actions: card.actions
    } );
  }
}

/// Propriedades do protótipo
ActionsMenu.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: ActionsMenu }
} );
