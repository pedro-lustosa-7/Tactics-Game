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

    // Alfabeta ações
    actions.sort( ( a, b ) => m.languages.keywords.getAction( a.name ).localeCompare( m.languages.keywords.getAction( b.name ), m.languages.current ) );

    // Iteração pelas ações
    for( let action of actions ) {
      // Atribui ação atual ao objeto de opções
      let actionObject = config.options[ action.name.slice( action.name.indexOf( '-' ) + 1 ) ] = {};

      // Texto da opção
      actionObject.text = m.languages.keywords.getAction( action.name );

      // Interação da ação

      /// Para 'atacar'
      if( action instanceof m.ActionAttack ) {
        // Identificadores
        let enabledAttacks = action.getEnabledAttacks();

        // Para caso não haja ataques disponíveis
        if( Object.values( enabledAttacks ).every( attacks => !attacks.length ) ) {
          // Remove ação alvo das opções de configuração
          delete config.options.attack;

          // Filtra ação alvo
          continue;
        }

        // Monta submenu de ataques habilitados para acionante
        actionObject.subMenu = new ActionsMenu( {
          name: 'attacks',
          options: ActionsMenu.setAttackOptions( action, enabledAttacks ),
          isSubMenu: true
        } );
      }

      /// Para 'convocar'
      else if( action instanceof m.ActionSummon ) {
        // Identificadores
        let enabledSummons = action.getEnabledSummons();

        // Para caso não haja convocações disponíveis
        if( !Object.keys( enabledSummons ).length ) {
          // Remove ação alvo das opções de configuração
          delete config.options.summon;

          // Filtra ação alvo
          continue;
        }

        // Monta submenu de convocações habilitadas para acionante
        actionObject.subMenu = new ActionsMenu( {
          name: 'summons',
          options: ActionsMenu.setSummonOptions( action, enabledSummons ),
          isSubMenu: true
        } );
      }

      /// Para outras ações, atribui função a ser executada
      else
        actionObject.action = () => ( action.currentExecution = action.execute() ).next();

      // Acrescenta adereço da opção
      actionObject.adornment = new PIXI.Graphics();

      // Registra forma do adereço
      actionObject.adornment.shapeName = this.getAdornmentShape( action );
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
      // Apenas executa função caso menu tenha uma ou mais opções
      if( !Object.keys( this.options ).length ) return false;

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

    /// Oculta menu de ações
    menu.hide = function () {
      // Identificadores
      var subMenuOptions = Object.values( this.options ).filter( option => option.subMenu ),
          hoverText = m.GameScreen.current.children.find( child => child.name?.endsWith( 'actions-menu-hover-text' ) );

      // Remove texto suspenso do menu ou de um de seus submenus, caso exista
      if( hoverText ) m.app.removeHoverText( hoverText );

      // Oculta submenus
      for( let option of subMenuOptions ) option.subMenu.visible = false;

      // Oculta menu
      this.visible = false;

      // Retorna menu
      return this;
    }

    /// Remove menu de ações caso se tenha clicado em um objeto que não suas opções com submenus
    menu.disposeOnBlur = function ( eventData = {} ) {
      // Identificadores
      var { target: currentTarget, type: eventType } = eventData,
          subMenuOptions = Object.values( this.options ).filter( option => option.subMenu ),
          hoverText = m.GameScreen.current.children.find( child => child.name?.endsWith( 'actions-menu-hover-text' ) );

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

      // Remove texto suspenso do menu ou de um de seus submenus, caso exista
      if( hoverText ) m.app.removeHoverText( hoverText );

      // Remove submenus da tela, e os destrói
      for( let option of subMenuOptions ) m.GameScreen.current.removeChild( option.subMenu ).destroy( { children: true } );

      // Remove evento de remoção do menu
      m.GameScreen.current.removeListener( 'click', this.disposeOnBlur, this );

      // Remove menu da tela, e o destrói
      m.GameScreen.current.removeChild( this ).destroy( { children: true } );
    }

    // Renderiza adereço relativo à opção passada
    menu.drawAdornment = function ( option ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Object.values( this.options ).some( menuOption => menuOption == option ) );
        m.oAssert( option.adornment instanceof PIXI.DisplayObject );
        m.oAssert( /^((circle-)|(square-))((empty)|(half)|(full))$/.test( option.adornment.shapeName ) );
      }

      // Identificadores
      var { adornment, adornment: { shapeName } } = option,
          color = m.data.colors[ option.isHighlighted ? 'white' : 'black' ],
          size = Math.abs( this.styleData.optionsText.fontSize * .6 );

      // Limpa renderização atual
      adornment.clear();

      // Renderiza adereço

      /// Caso adereço deva ser renderizado sem preenchimento, adiciona suas bordas; do contrário, adiciona seu preenchimento
      shapeName.endsWith( 'empty' ) ? adornment.lineStyle( 1, color, 1, 0 ) : adornment.beginFill( color );

      /// Corporifica forma segundo aparência indicada
      switch( shapeName ) {
        case 'circle-empty':
        case 'circle-full': {
          // Renderiza círculo
          adornment.drawCircle( 0, 0, size * .5 );

          // Ajusta pivô do círculo
          adornment.pivot.set( size * .5 * -1 );

          // Encerra operação
          break;
        }
        case 'square-empty':
        case 'square-full': {
          // Renderiza quadrado
          adornment.drawRect( 0, 0, size, size );

          // Encerra operação
          break;
        }
        case 'circle-half': {
          // Renderiza arco
          adornment.arc( 0, 0, size * .5, 0, Math.PI );

          // Ajusta pivô do arco
          adornment.pivot.set( size * .5 * -1, 0 );

          // Encerra operação
          break;
        }
        case 'square-half': {
          // Renderiza retângulo
          adornment.drawRect( 0, 0, size * .5, size );

          // Encerra operação
          break;
        }
      }

      /// Caso adereço deva ser renderizado sem preenchimento, finaliza-o
      if( !shapeName.endsWith( 'empty' ) ) adornment.endFill();

      // Retorna adereço
      return adornment;
    }

    // Retorna nome da forma através da que montar o adereço
    menu.getAdornmentShape = function ( action ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( action instanceof m.GameAction );

      // Identificadores
      var shapeName = '';

      // Inicia nome da forma segundo iteratividade da ação
      shapeName += action.iterativity == 'iterative' ? 'circle-' : 'square-';

      // Finaliza nome da forma
      shapeName += ( function () {
        // Identificadores
        var { committer, commitment } = action,
            matchFlow = m.GameMatch.current.flow;

        // Forma para caso período seja o da remobilização, acionante seja um humano, e menos de duas jogadas de humanos tenham sido feitas na paridade atual
        if( matchFlow.period instanceof m.RedeploymentPeriod && committer instanceof m.Human && matchFlow.parity.humanMovesCount < 2 ) return 'empty';

        // Define a forma segundo o acionamento da ação
        return commitment.type == 'free' ? 'empty' : commitment.subtype == 'partial' ? 'half' : 'full';
      } )();

      // Retorna nome da forma
      return shapeName;
    }

    // Atribuição de propriedades de 'styleData'
    let styleData = menu.styleData;

    /// Largura do conteúdo do menu
    styleData.menuContentWidth = 0;

    /// Preenchimento horizontal de opções
    styleData.optionPaddingX = 12;

    /// Preenchimento vertical de opções
    styleData.optionPaddingY = 8;

    /// Margem para adereço da opção do menu, quando existente
    styleData.optionAdornmentMarginX = 4;

    /// Margem para seta indicadora de submenu, para quando largura do menu for dinâmica e houver submenus
    styleData.optionArrowMarginX = 2;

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
    // Identificadores pré-validação
    var { target: card, type: eventType } = eventData,
        match = m.GameMatch.current;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( eventType == 'rightclick' );

    // Não executa função caso não haja uma partida atual
    if( !match ) return;

    // Não executa função caso fluxo não esteja suspenso
    if( !match.flow.isSuspended ) return;

    // Não executa função caso usuário não seja o controlador do fluxo
    if( m.GamePlayer.current != match.players.get( 'flow-controller' ) ) return;

    // Não executa função caso haja uma parada em andamento
    if( m.GameMatch.getActiveBreaks().length ) return;

    // Não executa função caso haja uma barra estática sendo exibida
    if( m.GameScreen.current.children.some( child => child.name?.endsWith( '-static-bar' ) && child.visible ) ) return;

    // Identificadores pós-validação
    var mousePositions = m.app.pixi.renderer.plugins.interaction.mouse.global,
        currentMenu = m.GameScreen.current.children.find( child => child.name?.endsWith( '-actions-menu' ) && !child.isSubMenu );

    // Caso já exista um menu de ações na tela, remove-o
    if( currentMenu ) currentMenu.disposeOnBlur( { target: card, type: eventType } );

    // Não continua função caso carta alvo não seja controlada pelo jogador alvo
    if( m.GamePlayer.current != card.getRelationships().controller ) return;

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
  // Define opções do submenu da ação 'atacar'
  setAttackOptions: {
    value: function ( action, enabledAttacks ) {
      // Identificadores
      var menuOptions = {};

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( action instanceof m.ActionAttack );

      // Itera por fontes de manobras
      for( let rank in enabledAttacks ) {
        // Itera por manobras da fonte alvo
        for( let maneuver of enabledAttacks[ rank ] ) {
          // Identificadores
          let optionName = `${ maneuver.name }-${ rank }`,
              maneuverSource = enabledAttacks[ rank ].source;

          // Montagem da opção

          /// Criação
          menuOptions[ optionName ] = {};

          /// Definição do texto
          menuOptions[ optionName ].text = m.languages.keywords.getManeuver( maneuver.name );

          /// Definição da ação
          menuOptions[ optionName ].action = makeAttack.bind( action, maneuver, action.committer.content.stats.effectivity.maneuvers[ rank ] );

          /// Havendo uma fonte de manobras, definição do texto suspenso
          if( maneuverSource ) menuOptions[ optionName ].hoverText =
            maneuverSource.content.designation.title + ' (' + (
              maneuverSource.isEmbedded ? m.languages.snippets.embedded : m.languages.snippets.getSomethingIn( maneuverSource.slot.name.replace( /^.+-/, '' ) )
            ) + ')';
        }
      }

      // Retorna opções do menu
      return menuOptions;

      // Executa ação 'atacar' via uma das opções do menu
      function makeAttack( maneuver, maneuverSource ) {
        // Define ataque da ação 'atacar'
        this.attack = {
          maneuver: maneuver, maneuverSource: maneuverSource
        };

        // Executa ação 'atacar'
        return ( this.currentExecution = this.execute() ).next();
      }
    }
  },
  // Define opções do submenu da ação 'convocar'
  setSummonOptions: {
    value: function ( action, enabledSummons ) {
      // Identificadores
      var menuOptions = {};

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
        this.token = new summonConstructor( { summoner: this.committer } );

        // Executa ação 'convocar'
        return ( this.currentExecution = this.execute() ).next();
      }
    }
  }
} );
