// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionsMenu = function ( config = {} ) {
  // Iniciação de propriedades
  ActionsMenu.init( this );

  // Identificadores
  var { name, actions = [], options = {} } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( actions.length || Object.values( options ).length );
    m.oAssert( actions.every( action => action instanceof m.GameAction ) );
  }

  // Configurações pré-superconstrutor

  /// Atribuição do nome
  if( name ) config.name = this.name = name.endsWith( '-' + this.name ) ? name : name + '-' + this.name;

  /// Preparação das ações para serem inseridas no menu de ações
  setupMenuOptions: {
    // Cria objeto de opções de 'config', caso ainda não exista
    config.options ??= {};

    // Iteração pelas ações
    for( let action of actions ) {
      // Atribui ação atual ao objeto de opções
      let actionObject = config.options[ action.name.slice( action.name.indexOf( '-' ) + 1 ) ] = {};

      // Texto da opção
      actionObject.text = m.languages.keywords.getAction( action.name );

      // Interação da ação

      /// Para 'convocar', monta submenu de convocações habilitadas para acionante
      if( action instanceof m.ActionSummon )
        actionObject.subMenu = new ActionsMenu( {
          name: 'summons',
          options: ActionsMenu.setSummonOptions( action ),
          isSubMenu: true
        } )

      /// Para outras ações, atribui função a ser executada
      else
        actionObject.action = () => ( action.currentExecution = action.execute() ).next();
    }
  }

  // Superconstrutor
  m.GameMenu.call( this, config );

  // Adiciona menu à tela
  m.GameScreen.current.addChild( this );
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

    /// Exibe menu de ações em posição específica
    menu.showAt = function ( position = {} ) {
      // Posiciona menu

      /// Horizontalmente
      this.position.x = ( this.width < m.GameScreen.current.width - position.x ) ?
        position.x : m.GameScreen.current.width - this.width;

      /// Verticalmente
      this.position.y = ( this.height < m.GameScreen.current.height - position.y ) ?
        position.y : m.GameScreen.current.height - ( this.height + ( m.GameScreen.current.height - position.y ) );

      // Exibe menu
      this.visible = true;

      // Retorna menu
      return this;
    }

    /// Remove menu de ações caso se tenha clicado em um objeto que não suas opções com submenus
    menu.disposeOnBlur = function ( eventData = {} ) {
      // Identificadores
      var { target: currentTarget, type: eventType } = eventData,
          subMenuOptions = Object.values( this.options ).filter( option => option.subMenu );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( [ 'click', 'rightclick' ].includes( eventType ) );

      // Para caso haja opções com submenus e evento seja de clique
      if( subMenuOptions.length && eventType == 'click' ) {
        // Itera por alvos clicados
        while( currentTarget ) {
          // Caso objeto clicado seja uma opção do menu com um submenu, encerra função
          if( subMenuOptions.includes( currentTarget ) ) return;

          // Atualiza alvo atual
          currentTarget = currentTarget.parent;
        }
      }

      // Remove submenus da tela, e os destrói
      for( let option of subMenuOptions ) m.GameScreen.current.removeChild( option.subMenu ).destroy( { children: true } );

      // Remove evento de remoção do menu
      m.GameScreen.current.removeListener( 'click', this.disposeOnBlur, this );

      // Remove menu da tela, e o destrói
      m.GameScreen.current.removeChild( this ).destroy( { children: true } );
    }

    // Atribuição de propriedades de 'styleData'
    let styleData = menu.styleData;

    /// Largura do conteúdo do menu
    styleData.menuContentWidth = 0;

    /// Preenchimento horizontal de opções
    styleData.optionPaddingX = 12;

    /// Preenchimento vertical de opções
    styleData.optionPaddingY = 8;

    /// Cor padrão do plano de fundo de opções do menu
    styleData.optionDefaultBackgroundColor = m.data.colors.semiwhite1;

    /// Cor de destaque do plano de fundo de opções do menu
    styleData.optionHighlightedBackgroundColor = m.data.colors.darkWineRed;

    /// Textos das opções
    styleData.optionsText = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -11 };

    /// Alinhamento horizontal dos textos do menu
    styleData.isToCenterTexts = false;
  }

  // Monta menu de ações
  ActionsMenu.build = function ( eventData = {} ) {
    // Não executa função caso não haja uma partida atual
    if( !m.GameMatch.current ) return;

    // Não executa função caso outra ação esteja sendo executada
    if( m.GameAction.currents.length ) return;

    // Identificadores
    var { target: card, type: eventType } = eventData,
        mousePositions = m.app.pixi.renderer.plugins.interaction.mouse.global,
        currentMenu = m.GameScreen.current.children.find( child => child.name?.endsWith( '-actions-menu' ) && !child.isSubMenu );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( eventType == 'rightclick' );

    // Caso já exista um menu de ações na tela, remove-o
    if( currentMenu ) currentMenu.disposeOnBlur( { target: card, type: eventType } );

    // Não continua função caso carta alvo não seja do controlador do fluxo
    if( m.GameMatch.current.flow.parity.parity != ( card.deck?.owner.parity ?? card.summoner.deck.owner.parity ) ) return;

    // Não continua função caso carta alvo não tenha ações
    if( !card.actions.length ) return;

    // Monta e mostra menu de ações da carta alvo
    return new ActionsMenu( {
      name: card.name,
      actions: card.actions
    } ).showAt( mousePositions );
  }
}

/// Propriedades do protótipo
ActionsMenu.prototype = Object.create( m.GameMenu.prototype, {
  // Construtor
  constructor: { value: ActionsMenu }
} );

// Métodos não configuráveis de 'ActionsMenu'
Object.defineProperties( ActionsMenu, {
  // Define opções do submenu da ação 'convocar'
  setSummonOptions: {
    value: function ( action ) {
      // Identificadores
      var menuOptions = {},
          enabledSummons = action.getEnabledSummons();

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( action instanceof m.ActionSummon );

      // Itera por convocações habilitadas
      for( let summonName in enabledSummons ) {
        // Identificadores
        let summonConstructor = enabledSummons[ summonName ];

        // Abre objeto da convocação
        menuOptions[ summonName ] = {};

        // Define texto da opção
        menuOptions[ summonName ].text = m.languages.keywords.getRace( summonName );

        // Define ação da opção
        menuOptions[ summonName ].action = summonTarget.bind( action, summonConstructor );
      }

      // Retorna opções do menu
      return menuOptions;

      // Executa ação de convocação tendo como alvo construtor passado
      function summonTarget( summonConstructor ) {
        // Define ficha da ação 'convocar'
        this.token = new summonConstructor( { summoner: this.trigger } );

        // Executa ação 'convocar'
        return ( this.currentExecution = this.execute() ).next();
      }
    }
  }
} );
