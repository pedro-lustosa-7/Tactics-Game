// Módulos
import * as m from '../../../../../modules.js';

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
  m.GameMenu.call( this, config );

  // Configurações pós-superconstrutor

  /// Atribuição do nome
  if( name ) this.name = name.endsWith( '-' + this.name ) ? name : name + '-' + this.name;

  /// Conteúdo do menu
  menuContent: {
    // Identificadores
    let textStyle = {
      fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -11
    };

    // Iteração pelas ações do menu
    for( let action of actions ) {
      // Atribuição da ação alvo
      let currentAction = this.actions[ action.name.slice( action.name.indexOf( '-' ) + 1 ) ] = this.addChild( new PIXI.Graphics() );

      // Atribuição do texto da ação
      currentAction.bitmap = currentAction.addChild( new PIXI.BitmapText( m.languages.keywords.getAction( action.name ), textStyle ) );

      // Captura da referência à ação alvo
      currentAction.source = action;

      // Identifica se ação está destacada
      currentAction.isHighlighted = false;
    }
  }

  /// Formatação do menu
  menuStyle: {
    // Identificadores
    let actions = Object.values( this.actions );

    // Itera por ações do menu
    for( let i = 0, previousAction; i < actions.length; i++, previousAction = actions[ i - 1 ] ) {
      // Renderiza opção alvo
      this.drawOption( options[ i ], false, menuContentWidth );

      // Posiciona verticalmente ação alvo
      actions[ i ].y = previousAction ? previousAction.y + previousAction.height : 0;
    }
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
  ActionsMenu.init = function ( menu ) {
    // Chama 'init' ascendente
    m.GameMenu.init( menu );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( menu instanceof ActionsMenu );

    // Atribuição de propriedades iniciais

    /// Nome
    menu.name = 'actions-menu';

    // Ações do menu
    menu.actions = {};

    /// Exibe menu de ações
    menu.show = function ( position ) {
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
    menu.hide = function () {
      // Não executa função caso menu de ações já esteja oculto
      if( !this.visible ) return;

      // Reoculta menu de ações
      this.visible = false;
    }
  }

  // Monta menu de ações
  ActionsMenu.build = function ( eventData = {} ) {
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
ActionsMenu.prototype = Object.create( m.GameMenu.prototype, {
  // Construtor
  constructor: { value: ActionsMenu }
} );
