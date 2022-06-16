// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BoardScreen = function ( config = {} ) {
  // Iniciação de propriedades
  BoardScreen.init( this );

  // Superconstrutor
  m.GameScreen.call( this, config );

  // Configurações pós-superconstrutor

  /// Eventos

  //// Para configurar entrada da tela
  m.events.screenChangeEnd.enter.add( this, BoardScreen.setupScreenEntering );

  //// Para configurar saída da tela
  m.events.screenChangeStart.leave.add( this, BoardScreen.setupScreenLeaving );
};

/// Propriedades do construtor
defineProperties: {
  // Atalhos da tela
  BoardScreen.shortcuts = [
    {
      description: '[Liberar/Suspender] fluxo',
      trigger: 'Tecla "Enter"',
      combinations: []
    },
    {
      description: 'Subir estágio no visor do fluxo',
      trigger: 'Tecla "Seta para cima"',
      combinations: []
    },
    {
      description: 'Descer estágio no visor do fluxo',
      trigger: 'Tecla "Seta para baixo"',
      combinations: []
    },
    {
      description: 'Manipular moldura na reserva ímpar',
      trigger: 'Tecla "1"',
      combinations: [
        { description: 'Alternar visibilidade' },
        { description: 'Alternar foco', shiftKey: true, altKey: true },
        { description: 'Alternar componente de estatísticas', ctrlKey: true },
        { description: 'Alternar componente de efeitos', shiftKey: true },
        { description: 'Alternar componente de comando', ctrlKey: true, shiftKey: true }
      ]
    }, {
      description: 'Manipular moldura na reserva par',
      trigger: 'Tecla "2"',
      combinations: [
        { description: 'Alternar visibilidade' },
        { description: 'Alternar foco', shiftKey: true, altKey: true },
        { description: 'Alternar componente de estatísticas', ctrlKey: true },
        { description: 'Alternar componente de efeitos', shiftKey: true },
        { description: 'Alternar componente de comando', ctrlKey: true, shiftKey: true }
      ]
    }, {
      description: 'Manipular moldura na grade ímpar do campo',
      trigger: 'Tecla "3"',
      combinations: [
        { description: 'Alternar visibilidade' },
        { description: 'Alternar foco', shiftKey: true, altKey: true },
        { description: 'Alternar componente de estatísticas', ctrlKey: true },
        { description: 'Alternar componente de efeitos', shiftKey: true },
        { description: 'Alternar componente de comando', ctrlKey: true, shiftKey: true }
      ]
    }, {
      description: 'Manipular moldura na grade par do campo',
      trigger: 'Tecla "4"',
      combinations: [
        { description: 'Alternar visibilidade' },
        { description: 'Alternar foco', shiftKey: true, altKey: true },
        { description: 'Alternar componente de estatísticas', ctrlKey: true },
        { description: 'Alternar componente de efeitos', shiftKey: true },
        { description: 'Alternar componente de comando', ctrlKey: true, shiftKey: true }
      ]
    }, {
      description: 'Mostrar apenas cartas na atividade alvo',
      trigger: 'Tecla "5" (Enquanto pressionada)',
      combinations: [
        { description: 'Suspensas' },
        { description: 'Ativas', ctrlKey: true },
        { description: 'Afastadas', shiftKey: true },
        { description: 'Findadas', ctrlKey: true, shiftKey: true }
      ]
    }, {
      description: 'Mostrar apenas cartas relacionadas a em que cursor pairar',
      trigger: 'Tecla "6" (Enquanto pressionada)',
      combinations: [
        { description: 'Pertencidas' },
        { description: 'Vinculadas', ctrlKey: true },
        { description: 'Em uso', shiftKey: true }
      ]
    }, {
      description: 'Alternar visibilidade da designação de cartas',
      trigger: 'Tecla "9"',
      combinations: [
        { description: 'Nos róis' },
        { description: 'No campo', ctrlKey: true },
        { description: 'Nas molduras', shiftKey: true },
        { description: 'Em todos os ambientes', ctrlKey: true, shiftKey: true }
      ]
    }, {
      description: 'Manipular configurações da tela',
      trigger: 'Tecla "0"',
      combinations: [
        { description: 'Exibir atalhos' }
      ]
    }, {
      description: 'Sair da tela',
      trigger: 'Tecla "Esc"',
      combinations: []
    }
  ];

  // Iniciação de propriedades
  BoardScreen.init = function ( boardScreen ) {
    // Chama 'init' ascendente
    m.GameScreen.init( boardScreen );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( boardScreen instanceof BoardScreen );

    // Atribuição de propriedades iniciais

    /// Nome
    boardScreen.name = 'board-screen';

    /// Barra de informações
    boardScreen.infoBar = new PIXI.Graphics();

    /// Partida
    boardScreen.match = null;

    /// Sai da tela atual
    boardScreen.exit = function ( event ) {
      // Valida execução da função se via evento de teclado
      if( event?.type == 'keydown' && event.key != 'Escape' ) return;

      // Retorna modal confirmando sobre saída da partida
      return new m.ConfirmationModal( {
        text: `Realmente desejas abandonar a partida atual?`,
        acceptAction: () => m.GameScreen.change( new m.OpeningScreen() )
      } ).insert();
    }

    // Atribuição de propriedades de 'frames'
    let frames = boardScreen.frames;

    /// Controla visibilidade de molduras
    frames.controlVisibility = function ( eventData = {} ) {
      // Apenas executa função caso evento concerna à etapa do arranjo
      if( eventData.eventType != 'arrangement-step' ) return false;

      // Altera visibilidade de molduras em função de se etapa do arranjo foi iniciada ou encerrada
      switch( eventData.method ) {
        case 'start':
          // Oculta molduras das reservas
          for( let frame of [ 0, 1 ] ) this[ frame ].hide();

          // Exibe molduras do campo
          for( let frame of [ 2, 3 ] ) this[ frame ].show();

          // Encerra operação
          break;
        case 'end':
          // Oculta molduras campo
          for( let frame of [ 2, 3 ] ) this[ frame ].hide();

          // Exibe molduras das reservas
          for( let frame of [ 0, 1 ] ) this[ frame ].show();

          // Encerra operação
          break;
        default:
          return false;
      }
    }

    // Atribuição de propriedades de 'infoBar'
    let infoBar = boardScreen.infoBar;

    /// Seções
    infoBar.sections = {};

    /// Renderiza barra de informações
    infoBar.draw = function () {
      // Identificadores
      var { general: generalSection, odd: oddSection, even: evenSection } = this.sections,
          barHeight = this.height;

      // Limpa renderização atual
      this.clear();

      // Renderização do botão

      /// Preenchimento
      this.beginFill( m.data.colors.semiblack4 );

      /// Confecção
      this.drawRect( 0, 0, m.app.pixi.screen.width, barHeight );

      /// Finalização
      this.endFill();

      // Posicionamento dos contedores

      /// Contedor da seção geral
      generalSection.position.set( this.width * .5 - generalSection.width * .5, barHeight * .5 - generalSection.height * .5 );

      /// Contedor da seção ímpar
      oddSection.position.set( 0 );

      /// Contedor da seção par
      evenSection.position.set( this.width - evenSection.width, 0 );

      // Força altura da barra de informações a continuar igual ao valor original
      this.height = barHeight;
    }

    /// Monta menu de fluxo
    infoBar.buildFlowMenu = function ( eventData ) {
      // Identificadores
      var flowContainer = this.sections.general.flow,
          flowMenu = boardScreen.children.find( child => child.name == 'flow-toggleable-menu' ),
          isOnlyToRemoveMenu = flowMenu?.visible;

      // Para caso já exista um menu de fluxo
      if( flowMenu ) {
        // Retira o evento de ocultamento do menu de fluxo atual
        boardScreen.removeListener( 'click', flowMenu.disposeOnBlur, flowMenu );

        // Remove da tela menu de fluxo atual
        boardScreen.removeChild( flowMenu ).destroy( { children: true } );

        // Caso execução da função seja apenas para remover o menu de fluxo atual, encerra-a
        if( isOnlyToRemoveMenu ) return;
      }

      // Adiciona à tela novo menu de fluxo
      flowMenu = boardScreen.addChild( new m.ToggleableMenu( {
        name: 'flow-toggleable-menu',
        triggers: [ flowContainer ],
        options: setMenuOptions.call( this ),
        styleData: {
          optionsText: { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16 }
        },
        isSilent: true
      } ) );

      // Posiciona menu de fluxo
      flowMenu.position.set( flowContainer.getBounds().x, this.y + this.height );

      // Torna menu de fluxo visível
      flowMenu.visible = true;

      // Monta opções do menu de fluxo
      function setMenuOptions() {
        // Identificadores
        var currentStage = boardScreen.match.flow.round,
            options = {};

        // Itera por estágios atuais da partida
        do {
          // Define opção para o estágio atual
          options[ currentStage.name ] = {
            text: currentStage.displayName,
            action: this.changeDisplayedStage.bind( this, currentStage ),
            isToKeepAfterAction: true
          }

          // Atualiza estágio atual
          currentStage = currentStage.children.active;
        }
        while( currentStage && !( currentStage instanceof m.FlowMove ) );

        // Retorna opções do menu de fluxo
        return options;
      }
    }

    // Altera estágio a ser exibido no contedor de fluxo para o passado
    infoBar.changeDisplayedStage = function ( stage ) {
      // Identificadores
      var generalSection = this.sections.general,
          { flow: flowContainer, config: configIcon } = generalSection,
          { bitmap: flowText, arrow: flowArrow } = flowContainer,
          flowMenu = boardScreen.children.find( child => child.name == 'flow-toggleable-menu' ),
          configMenu = boardScreen.children.find( child => child.name == 'config-toggleable-menu' );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( stage instanceof m.FlowUnit );

      // Não executa função caso texto do estágio sendo exibido seja igual ao do estágio passado
      if( flowText.text == stage.displayName ) return this;

      // Oculta menu de seleção de fluxo, quando existente
      if( flowMenu ) flowMenu.visible = false;

      // Atualiza texto sobre fluxo
      flowText.text = stage.displayName;

      // Atualiza nome da unidade de fluxo a que texto é relativo
      flowText.flowType = stage.flowType;

      // Posicionamentos horizontais

      /// Da seta de escolha da exibição do estágio atual
      flowArrow.x = flowText.x + flowText.width + flowArrow.width * .5 + 4;

      /// Do contedor da seção geral
      generalSection.x = this.width * .5 - generalSection.width * .5;

      /// Do menu de configurações, quando existente
      if( configMenu ) configMenu.x = configIcon.getBounds().x - configMenu.width * .5;

      // Retorna menu de informações
      return this;
    }

    /// Atualiza exibidor do estágio atual
    infoBar.updateDisplayedStage = function ( eventData = {} ) {
      // Apenas executa função ao início de estágios
      if( eventData.method != 'start' ) return false;

      // Identificadores
      var gameFlow = boardScreen.match.flow,
          flowText = this.sections.general.flow.bitmap,
          currentStage = gameFlow[ flowText.flowType ] ?? gameFlow.period ?? gameFlow.step ?? gameFlow.round,
          flowMenu = boardScreen.children.find( child => child.name == 'flow-toggleable-menu' );

      // Oculta menu de seleção de fluxo, quando existente
      if( flowMenu ) flowMenu.visible = false;

      // Altera estágio sendo exibido para o atual
      return this.changeDisplayedStage( currentStage );
    }

    /// Atualiza seção de jogadas
    infoBar.updateMovesData = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio, ou quando jogadas de fontes controláveis forem desenvolvidas
      if( eventData.method != 'start' && ( !( eventData.stage instanceof m.FlowMove ) || eventData.stage.source.isUncontrollable ) ) return false;

      // Identificadores
      var gameFlow = boardScreen.match.flow,
          { stage } = eventData,
          targetParities = [];

      // Caso função tenha sido acionada via uma jogada, adiciona ao arranjo de paridades a do jogador dessa jogada
      if( stage instanceof m.FlowMove )
        targetParities.push( stage.source instanceof m.Player ? stage.source.parity : ( stage.source.deck?.owner ?? stage.source.summoner.deck.owner ).parity )

      // Do contrário, adiciona ambas as paridades ao arranjo de paridades
      else
        targetParities.push( 'odd', 'even' );

      // Itera por paridades alvo
      for( let parity of targetParities ) {
        // Identificadores
        let { movesData } = this.sections[ parity ].sections,
            currentMoves = gameFlow.moves[ parity ].filter( move => !move.source.isUncontrollable ),
            finishedMoves = currentMoves.filter( move => move.development >= 1 ),
            unfinishedMoves = currentMoves.filter( move => move.development < 1 );

        // Atualiza texto sobre jogadas do jogador alvo
        movesData.bitmap.text = `${ finishedMoves.length }/${ currentMoves.length }`;

        // Atualiza texto suspenso sobre jogadas do jogador alvo
        movesData.bitmap.hoverText = ( function () {
          // Identificadores
          var hoverText = '';

          // Para caso haja jogadas concluídas
          if( finishedMoves.length ) {
            // Adiciona ao texto suspenso indicador de jogadas concluídas
            hoverText += 'Jogadas concluídas:\n';

            // Adiciona ao texto suspenso nome de exibição das jogadas concluídas
            hoverText += finishedMoves.reduce( ( accumulator, current ) => accumulator += `  ${ current.displayName }\n`, '' );

            // Adiciona ao texto suspenso quebra de linha
            hoverText += '\n';
          }

          // Para caso haja jogadas abertas
          if( unfinishedMoves.length ) {
            // Adiciona ao texto suspenso indicador de jogadas abertas
            hoverText += 'Jogadas não concluídas:\n';

            // Adiciona ao texto suspenso nome de exibição das jogadas abertas
            hoverText += unfinishedMoves.reduce( ( accumulator, current ) => accumulator += `  ${ current.displayName }\n`, '' );
          }

          // Retorna texto suspenso
          return hoverText;
        } )().trimEnd();
      }
    }

    /// Atualiza seção de dados dos baralhos do jogo
    infoBar.updateDeckData = function ( eventData ) {
      // Identificadores
      var { eventCategory, eventTarget: card, formerActivity, useTarget } = eventData,
          { deckData } = this.sections[ card.deck.owner.parity ].sections,
          targetSections = deckData.sections,
          formerKeyword = eventCategory == 'card-activity' ? formerActivity : card.isInUse ? 'active' : 'inUse',
          newKeyword = card.isInUse ? 'inUse' : card.activity,
          [ formerSection, newSection ] = [ targetSections[ formerKeyword ], targetSections[ newKeyword ] ],
          componentsArray = card.deck.owner.parity == 'odd' ? deckData.children.slice().reverse() : deckData.children;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( card instanceof m.Card );
        m.oAssert( [ 'card-activity', 'card-use' ].includes( eventCategory ) );

        // Para caso evento seja de mudança de atividade
        if( eventCategory == 'card-activity' ) {
          m.oAssert( formerActivity == 'unlinked' || formerSection );
          m.oAssert( card.activity == 'unlinked' || newSection );
        }
      }

      // Para eventos mudança de uso, apenas executa função caso alvo do evento seja igual ao alvo do uso
      if( eventCategory == 'card-use' && card != useTarget ) return;

      // Para caso haja uma antiga seção
      if( formerSection ) {
        // Captura quantidade de cartas da antiga seção
        let cardsArray = card.deck.cards[ formerKeyword ];

        // Ajusta quantidade de cartas da antiga seção, caso ela seja a de cartas ativas
        if( formerKeyword == 'active' ) cardsArray = cardsArray.filter( card => !card.isInUse );

        // Atualiza quantidade de cartas da antiga seção da carta alvo
        formerSection.bitmap.text = cardsArray.length.toString();
      }

      // Para caso haja uma nova seção
      if( newSection ) {
        // Captura quantidade de cartas da nova seção
        let cardsArray = card.deck.cards[ newKeyword ];

        // Ajusta quantidade de cartas da nova seção, para caso carta alvo esteja ativa mas em desuso
        if( newKeyword == 'active' ) cardsArray = cardsArray.filter( card => !card.isInUse );

        // Atualiza quantidade de cartas da nova seção da carta alvo
        newSection.bitmap.text = cardsArray.length.toString();
      }

      // Atualiza posicionamento horizontal dos contedores na seção de atividade
      for( let i = 0, previousComponent; i < componentsArray.length; i++, previousComponent = componentsArray[ i - 1 ] )
        componentsArray[ i ].x = previousComponent ? previousComponent.x + previousComponent.width + 8 : 0;
    }

    /// Atualiza seção de pontos de destino
    infoBar.updateFateData = function ( eventData ) {
      // Identificadores
      var { eventTarget: player } = eventData,
          currentFate = player.fatePoints.current,
          { fateData } = this.sections[ player.parity ].sections;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( player instanceof m.Player );

      // Atualiza texto sobre pontos de destino do jogador alvo
      fateData.bitmap.text = currentFate.intransitive && currentFate.transitive ?
        `${ currentFate.transitive } + ${ currentFate.intransitive }` : `${ currentFate.get() }`;

      // Atualiza texto suspenso do texto sobre pontos de destino do jogador alvo
      fateData.bitmap.hoverText =
        `Pontos transitivos: ${ currentFate.transitive }\n` +
        `Pontos intransitivos: ${ currentFate.intransitive }`;
    }

    // Atribuição de propriedades de 'infoBar.sections'
    let infoBarSections = infoBar.sections;

    /// Seção geral
    infoBarSections.general = infoBar.addChild( new PIXI.Container() );

    /// Seção ímpar
    infoBarSections.odd = infoBar.addChild( new PIXI.Container() );

    /// Seção par
    infoBarSections.even = infoBar.addChild( new PIXI.Container() );
  }
}

/// Propriedades do protótipo
BoardScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: BoardScreen }
} );

// Métodos não configuráveis de 'BoardScreen'
Object.defineProperties( BoardScreen, {
  // Configura entrada da tela
  setupScreenEntering: {
    value: function () {
      // Identificadores
      var { infoBar } = this,
          gameMatch = this.match = m.GameMatch.current = new m.GameMatch( {
            decks: { odd: m.GameUser.current.decks[ 0 ], even: m.GameUser.current.decks[ 1 ] }
          } ),
          { players: gamePlayers, decks: gameDecks, flow: gameFlow } = gameMatch,
          { field, pools } = gameMatch.environments;

      // Monta molduras da tela
      configScreenFrames: {
        // Montagem das molduras

        /// Do rol ímpar
        pools.odd.addChild( new m.GameFrame( {
          name: 'frame-1', type: 'poolFrame', substitute: pools.odd.reserve, y: pools.odd.reserve.y - m.Pool.paddingY * .5
        } ) );

        /// Do rol par
        pools.even.addChild( new m.GameFrame( {
          name: 'frame-2', type: 'poolFrame', substitute: pools.even.reserve, y: pools.even.reserve.y - m.Pool.paddingY * .5
        } ) );

        /// Da grade ímpar do campo
        field.addChild( new m.GameFrame( {
          name: 'frame-3', type: 'fieldFrame', substitute: field.grids.odd, y: field.grids.odd.y - m.Field.paddingY * .5
        } ) );

        /// Da grade par do campo
        field.addChild( new m.GameFrame( {
          name: 'frame-4', type: 'fieldFrame', substitute: field.grids.even, y: field.grids.even.y - m.Field.paddingY * .5
        } ) );

        // Eventos

        /// Para controlar visibilidade de molduras segundo se fluxo está ou não na etapa do arranjo
        m.events.flowChangeEnd.arrangementStep.add( gameMatch, this.frames.controlVisibility, { context: this.frames } );
      }

      // Monta barra de informações
      buildInfoBar: {
        // Identificadores
        let { general: generalSection, odd: oddSection, even: evenSection } = infoBar.sections,
            { displayName: userName, image: userImage } = m.GameUser.current.account,
            textStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 },
            [ barHeight, outerMarginX ] = [ 40, 50 ];

        // Montagem dos contedores

        /// Geral
        generalSection: {
          // Identificadores
          let configIcon = generalSection.config = generalSection.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.config ] ) ),
              flowContainer = generalSection.flow = generalSection.addChild( new PIXI.Container() ),
              flowText = flowContainer.bitmap = flowContainer.addChild( new PIXI.BitmapText( '', textStyle ) ),
              flowArrow = flowContainer.arrow = flowContainer.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) ),
              [ configMarginX, arrowMarginX ] = [ 8, 4 ];

          // Configurações do ícone de configurações

          /// Redimensionamento
          configIcon.oScaleByGreaterSize( 15 );

          /// Definição do texto suspenso
          configIcon.hoverText = 'Configurações';

          /// Nomeação do texto suspenso
          configIcon.hoverTextName = 'info-bar-hover-text';

          // Configurações do exibidor do estágio atual

          /// Tipo de fluxo sendo exibido
          flowText.flowType = 'step';

          // Configurações da seta de escolha da exibição do estágio atual

          /// Redimensionamento
          flowArrow.scale.set( .15 );

          /// Âncoras
          flowArrow.anchor.set( .5 );

          /// Rotação
          flowArrow.angle = 270;

          // Posicionamentos

          /// Do ícone de configurações
          configIcon.position.set( 0, generalSection.height * .5 - configIcon.height * .5 - 1.5 );

          /// Do contedor do fluxo
          flowContainer.position.set( configIcon.x + configIcon.width + configMarginX, generalSection.height * .5 - flowContainer.height * .5 );

          /// Da seta de escolha da exibição do estágio atual
          flowArrow.position.set( flowText.x + flowText.width + flowArrow.width * .5 + arrowMarginX, flowContainer.height * .5 );

          // Torna interativos ícone de configurações e contedor de fluxo
          for( let component of [ configIcon, flowContainer ] ) component.buttonMode = component.interactive = true;

          // Eventos

          /// Para exibição de texto suspenso do ícone de configurações
          configIcon.addListener( 'mouseover', m.app.showHoverText );

          /// Para montagem de um menu do fluxo atualizado quando contedor do fluxo for clicado
          flowContainer.addListener( 'click', infoBar.buildFlowMenu, infoBar );

          /// Para emissão de som ao clicar em contedor do fluxo
          flowContainer.addListener( 'click', () =>
            m.assets.audios.soundEffects[ this.children.find(child => child.name == 'flow-toggleable-menu')?.visible ? 'click-next' : 'click-previous' ].play(),
          this );

          /// Para atualizar indicador do estágio atual
          m.events.flowChangeEnd.any.add( gameMatch, this.infoBar.updateDisplayedStage, { context: this.infoBar } );
        }

        /// De paridades
        paritiesSection: {
          // Itera por paridades
          for( let parity of [ 'odd', 'even' ] ) {
            // Identificadores
            let barSection = infoBar.sections[ parity ],
                componentSections = barSection.sections = {},
                accountData = componentSections.accountData = barSection.addChild( new PIXI.Container() ),
                movesData = componentSections.movesData = barSection.addChild( new PIXI.Container() ),
                deckData = componentSections.deckData = barSection.addChild( new PIXI.Container() ),
                fateData = componentSections.fateData = barSection.addChild( new PIXI.Container() ),
                componentSectionsArray = parity == 'odd' ? [ accountData, movesData, deckData, fateData ] : [ fateData, deckData, movesData, accountData ],
                marginX = 4;

            // Conteúdo da subseção de dados da conta
            accountDataContent: {
              // Geração da imagem do jogador
              let playerImage = accountData.playerImage = accountData.addChild( new PIXI.Sprite.from( userImage ) );

              // Configurações da imagem

              /// Redimensionamento
              [ playerImage.width, playerImage.height ] =  [ barHeight, barHeight ];

              /// Interatividade
              playerImage.interactive = true;

              /// Texto suspenso
              playerImage.hoverText = userName;

              /// Nome do texto suspenso
              playerImage.hoverTextName = `info-bar-hover-text`;

              /// Adiciona evento para exibição do texto suspenso
              playerImage.addListener( 'mouseover', m.app.showHoverText );
            }

            // Conteúdo da subseção de jogadas
            movesData: {
              // Identificadores
              let movesIcon = movesData.icon = movesData.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.moves ] ) ),
                  movesText = movesData.bitmap = movesData.addChild( new PIXI.BitmapText( '0/0', textStyle ) );

              // Redimensionamento do ícone
              movesIcon.oScaleByGreaterSize( 28 );

              // Posicionamento dos componentes

              /// Ícone
              movesIcon.position.set( 0, barHeight * .5 - movesIcon.height * .5 );

              /// Texto
              movesText.position.set( movesIcon.width + marginX, barHeight * .5 - movesText.height * .5 );

              // Definição do texto suspenso

              /// Do ícone
              movesIcon.hoverText =
                m.languages.keywords.getFlow( 'move', { plural: true } ) + ' ' + m.languages.keywords.getParity( parity, { plural: true } ).toLowerCase() +
                ' de fontes controláveis';

              /// Do texto
              movesText.hoverText = '';

              // Configurações em comum entre componentes
              for( let component of [ movesIcon, movesText ] ) {
                // Interatividade
                component.interactive = true;

                // Nomeação do texto suspenso
                component.hoverTextName = `info-bar-hover-text`;

                // Adição de evento para exibição de texto suspenso
                component.addListener( 'mouseover', m.app.showHoverText );
              }

              // Eventos

              /// Para, na barra de informações, atualizar jogadas do jogador alvo
              for( let flowEvent of [ 'setupTurn', 'period', 'move' ] )
                m.events.flowChangeEnd[ flowEvent ].add( gameMatch, infoBar.updateMovesData, { context: infoBar } );
            }

            // Conteúdo da subseção de dados do baralho
            deckDataContent: {
              // Identificadores
              let deckSections = deckData.sections = {};

              // Itera por atividades
              for( let activity of [ 'inUse', 'active', 'suspended', 'withdrawn', 'ended' ] ) {
                // Identificadores
                let activityContainer = deckSections[ activity ] = deckData.addChild( new PIXI.Container() ),
                    activityIcon = activityContainer.icon = activityContainer.addChild( new PIXI.Sprite(
                      PIXI.utils.TextureCache[ m.assets.images.icons.activities[ activity ] ]
                    ) ),
                    activityText = activityContainer.bitmap = activityContainer.addChild( new PIXI.BitmapText(
                      activity != 'active' ? gameDecks[ parity ].cards[ activity ].length.toString() :
                                             gameDecks[ parity ].cards.active.filter( card => !card.isInUse ).length.toString(),
                      textStyle ) ),
                    usageText = activity == 'inUse' ? 'em uso ' : activity == 'active' ? 'em desuso ' : '';

                // Redimensiona ícone
                activityIcon.oScaleByGreaterSize( 28 );

                // Posiciona componentes

                /// Ícone
                activityIcon.position.set( 0, activityContainer.height * .5 - activityIcon.height * .5 );

                /// Texto
                activityText.position.set( activityIcon.width + marginX, activityContainer.height * .5 - activityText.height * .5 );

                // Interatividade
                activityIcon.interactive = true;

                // Texto suspenso

                /// Definição
                activityIcon.hoverText =
                  'Cartas ' + m.languages.keywords.getActivity( activity, { plural: true, feminine: true } ).toLowerCase() + ' ' + usageText +
                  m.languages.keywords.getParity( parity, { plural: true } ).toLowerCase();

                /// Nomeação
                activityIcon.hoverTextName = `info-bar-hover-text`;

                /// Adição de evento para exibição de texto suspenso
                activityIcon.addListener( 'mouseover', m.app.showHoverText );
              }
            }

            // Conteúdo da subseção de pontos de destino
            fateDataContent: {
              // Identificadores
              let currentFate = gamePlayers[ parity ].fatePoints.current,
                  fateIcon = fateData.icon = fateData.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.fatePoints ] ) ),
                  fateText = fateData.bitmap = fateData.addChild( new PIXI.BitmapText( '0', textStyle ) );

              // Redimensionamento do ícone
              fateIcon.oScaleByGreaterSize( 28 );

              // Posicionamento dos componentes

              /// Ícone
              fateIcon.position.set( 0, barHeight * .5 - fateIcon.height * .5 );

              /// Texto
              fateText.position.set( fateIcon.width + marginX, barHeight * .5 - fateText.height * .5 );

              // Definição do texto suspenso

              /// Do ícone
              fateIcon.hoverText =
                m.languages.keywords.getMisc( 'fatePoints', { plural: true } ) + ' ' + m.languages.keywords.getParity( parity, { plural: true } ).toLowerCase();

              /// Do texto
              fateText.hoverText =
                `Pontos transitivos: ${ currentFate.transitive }\n` +
                `Pontos intransitivos: ${ currentFate.intransitive }`;

              // Configurações em comum entre componentes
              for( let component of [ fateIcon, fateText ] ) {
                // Interatividade
                component.interactive = true;

                // Nomeação do texto suspenso
                component.hoverTextName = `info-bar-hover-text`;

                // Adição de evento para exibição de texto suspenso
                component.addListener( 'mouseover', m.app.showHoverText );
              }

              // Eventos

              /// Para, na barra de informações, atualizar pontos de destino do jogador alvo
              m.events.fatePointsChangeEnd.any.add( gamePlayers[ parity ], infoBar.updateFateData, { context: infoBar } );
            }

            // Iteração por subseções
            for( let x = 0; x < componentSectionsArray.length; x++ ) {
              // Identificadores
              let subSection = componentSectionsArray[ x ],
                  previousSection = componentSectionsArray[ x - 1 ],
                  componentsArray = parity == 'odd' ? subSection.children.slice().reverse() : subSection.children;

              // Posicionamento da subseção
              if( previousSection ) subSection.x = previousSection.x + previousSection.width + outerMarginX;

              // Avança para próximo componente caso o atual não seja o sobre dados do baralho
              if( subSection != deckData ) continue;

              // Iteração por componentes
              for( let y = 0, innerMarginX = 16; y < componentsArray.length; y++ ) {
                // Identificadores
                let [ currentComponent, previousComponent ] = [ componentsArray[ y ], componentsArray[ y - 1 ] ];

                // Posicionamento do componente alvo

                /// Horizontal
                if( previousComponent ) currentComponent.x = previousComponent.x + previousComponent.width + innerMarginX;

                /// Vertical
                currentComponent.y = barHeight * .5 - currentComponent.height * .5;
              }
            }
          }
        }

        // Força altura da barra de informações a ser igual ao valor previsto
        infoBar.height = barHeight;

        // Renderiza barra de informações
        infoBar.draw();

        // Inseri barra de informações na tela
        this.addChild( infoBar );
      }

      // Inicia partida
      gameMatch.begin();

      // Monta menus da tela
      buildScreenMenus: {
        // Identificadores
        let configIcon = infoBar.sections.general.config,
            configMenu = configIcon.menu = this.addChild( new m.ToggleableMenu( {
              name: 'config-toggleable-menu',
              triggers: [ configIcon ],
              options: {
                exit: {
                  text: 'Sair',
                  action: this.exit
                }
              },
              styleData: {
                optionsText: { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16 }
              }
            } ) );

        // Posicionamento do menu de configurações
        configMenu.position.set( configIcon.getBounds().x - configMenu.width * .5, infoBar.y + infoBar.height );
      }

      // Eventos

      /// Adiciona evento para o controle do estágio sendo exibido no contedor do fluxo
      window.addEventListener( 'keydown', BoardScreen.controlDisplayedStage );

      /// Adiciona evento de definição da moldura em foco
      window.addEventListener( 'keydown', BoardScreen.setFocusedFrame );

      /// Adiciona evento de exibição das molduras da tela
      window.addEventListener( 'keydown', BoardScreen.toggleFrame );

      /// Adiciona evento de mudança do componente visível do conteúdo em molduras
      window.addEventListener( 'keydown', BoardScreen.changeFrameContentComponent );

      /// Adiciona evento para filtrar exibição de cartas segundo sua atividade
      window.addEventListener( 'keydown', BoardScreen.showCardsByActivity );

      /// Adiciona evento para filtrar exibição de cartas segundo propriedades da carta alvo
      window.addEventListener( 'keydown', BoardScreen.showCardsByTargetCardProperties );

      /// Adiciona evento para desfazer filtros de exibição de cartas
      window.addEventListener( 'keyup', BoardScreen.showAllCards );

      /// Adiciona evento de alternamento da exibição das seções de cartas
      window.addEventListener( 'keydown', BoardScreen.toggleCardSections );

      /// Adiciona evento para mostrar atalhos da tela
      window.addEventListener( 'keydown', this.showScreenShortcuts );

      /// Adiciona evento para sair da tela
      window.addEventListener( 'keydown', this.exit );

      // Disposição de cartas no campo para amostra, se baralhos do jogo forem os de amostra
      setupField: {
        // Identificadores
        let matchDecks = Object.values( gameDecks ),
            sampleDeck1 = matchDecks.find( deck => deck.name == 'first-sample-main-deck' ),
            sampleDeck2 = matchDecks.find( deck => deck.name == 'second-sample-main-deck' );

        // Para caso baralho de amostra 1 exista
        if( sampleDeck1 ) {
          // Identificadores
          let orcWarlock = sampleDeck1.cards.find( card => card instanceof m.OrcWarlock ),
              orcAxeman = sampleDeck1.cards.find( card => card instanceof m.OrcAxeman ),
              wolfmancyFlute = sampleDeck1.cards.find( card => card instanceof m.ImplementWolfmancyFlute );

          // Ativa orque bruxo
          orcWarlock.activate( 'A1' );

          // Afasta orque machadeiro
          orcAxeman.inactivate( 'withdrawn' );

          // Ativa flauta da lupimancia
          wolfmancyFlute.activate( orcWarlock );

          // Convoca espírito
          orcWarlock.summon( new m.Spirit( { summoner: orcWarlock } ), 'B1' );

          // Convoca demônio
          orcWarlock.summon( new m.Demon( { summoner: orcWarlock } ), 'B2' );

          // Convoca morto-vivo
          new m.Undead( { summoner: orcWarlock, being: orcAxeman } ).activate( 'B3' );

          // Convoca golem
          // new m.Golem( { summoner: orcWarlock } ).activate( 'B4' );

          // Convoca lobo
          wolfmancyFlute.summon( new m.Wolf( { summoner: wolfmancyFlute } ), 'A3' );

          // Convoca enxame
          new m.Swarm( { summoner: orcWarlock } ).activate( 'A4' );

          // Finda carta aleatória
          sampleDeck1.cards[ 22 ].inactivate( 'ended' );
        }

        // Para caso baralho de amostra 2 exista
        if( sampleDeck2 ) {
          // Identificadores
          let humanWarlock = sampleDeck2.cards.find( card => card instanceof m.HumanWarlock ),
              gnomeTheurgist = sampleDeck2.cards.find( card => card instanceof m.GnomeTheurgist ),
              commanderDofro = sampleDeck2.cards.commander,
              mediumWeapon = sampleDeck2.cards.find( card => card instanceof m.Weapon && card.content.typeset.size == 'medium' ),
              mediumGarment = sampleDeck2.cards.find( card => card instanceof m.Garment && card.content.typeset.size == 'medium' );

          // Ativa humano bruxo
          humanWarlock.activate( 'A1' );

          // Vicula equipamentos a humano

          /// Arma
          mediumWeapon.activate( humanWarlock ).disuse();

          /// Traje
          mediumGarment.activate( humanWarlock );

          // Convoca urso
          //new m.Bear( { summoner: humanWarlock } ).activate( 'A2' );

          // Convoca salamandra dourada
          humanWarlock.summon( new m.GoldenSalamander( { summoner: humanWarlock } ), 'B1' );

          // Convoca salamandra anilada
          humanWarlock.summon( new m.IndigoSalamander( { summoner: humanWarlock } ), 'B2' );

          // Ativa gnomo teurgo
          gnomeTheurgist.activate( 'A4' );

          // Convoca tulpa
          gnomeTheurgist.summon( new m.Tulpa( { summoner: gnomeTheurgist } ), 'B3' );

          // Convoca anjo
          //gnomeTheurgist.summon( new m.Angel( { summoner: gnomeTheurgist } ), 'B4' );

          // Ativa comandante
          commanderDofro.activate( 'A3' );
        }
      }

      // Variáveis globais, para depuração
      if( m.app.isInDevelopment ) {
        // Variáveis da partida
        [ window.gameMatch, window.gamePlayers, window.gameDecks, window.gameFlow, window.field, window.pools ] =
        [ gameMatch, gamePlayers, gameDecks, gameFlow, field, pools ];

        // Outras variáveis
        window.infoBar = this.infoBar;
      }
    }
  },
  // Configura saída da tela
  setupScreenLeaving: {
    value: function () {
      // Remove eventos 'keydown'
      for( let handler of [
        BoardScreen.controlDisplayedStage, BoardScreen.setFocusedFrame, BoardScreen.toggleFrame, BoardScreen.changeFrameContentComponent,
        BoardScreen.showCardsByActivity, BoardScreen.showCardsByTargetCardProperties, BoardScreen.toggleCardSections, this.showScreenShortcuts, this.exit
      ] )
        window.removeEventListener( 'keydown', handler );

      // Remove eventos 'keyup'
      for( let handler of [ BoardScreen.showAllCards ] ) window.removeEventListener( 'keyup', handler );

      // Remove variáveis globais, se em ambiente de desenvolvimento
      if( m.app.isInDevelopment )
        for( let key of [ 'gameMatch', 'gamePlayers', 'gameDecks', 'gameFlow', 'field', 'pools', 'infoBar' ] ) window[ key ] = null;

      // Encerra partida atual, caso exista
      this.match?.end();
    }
  },
  // Controla estágio sendo exibido no contedor do fluxo
  controlDisplayedStage: {
    value: function ( event ) {
      // Apenas executa função caso teclas pressionadas sejam válidas
      if( ![ 'ArrowUp', 'ArrowDown' ].includes( event.code ) ) return;

      // Identificadores
      var boardScreen = m.GameScreen.current,
          currentFlowType = boardScreen.infoBar.sections.general.flow.bitmap.flowType,
          currentStage = boardScreen.match.flow[ currentFlowType ],
          targetStage = event.code == 'ArrowUp' ? currentStage?.parent : currentStage?.children.active;

      // Caso um alvo que não uma jogada exista, altera para ele o estágio sendo atualmente exibido no contedor do fluxo
      if( targetStage && !( targetStage instanceof m.FlowMove ) ) boardScreen.infoBar.changeDisplayedStage( targetStage );

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      return event.preventDefault();
    }
  },
  // Define moldura em foco
  setFocusedFrame: {
    value: function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( ![ 'Digit1', 'Digit2', 'Digit3', 'Digit4' ].includes( event.code ) || event.ctrlKey || !event.shiftKey || !event.altKey ) return;

      // Alteração da moldura em foco
      m.GameFrame.setFocusedFrame( m.GameScreen.current.frames[ event.code.slice( 'Digit'.length ) - 1 ] );

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      return event.preventDefault();
    }
  },
  // Controla exibição das molduras da tela
  toggleFrame: {
    value: function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( ![ 'Digit1', 'Digit2', 'Digit3', 'Digit4' ].includes( event.code ) ) return;

      // Identifica moldura alvo
      var targetFrame = m.GameScreen.current.frames[ event.code.slice( 'Digit'.length ) - 1 ];

      // Se moldura alvo estiver em foco ou uma tecla de controle foi pressionada, sempre mostra moldura; do contrário, alterna sua exibição
      targetFrame.isInFocus || [ event.shiftKey, event.ctrlKey, event.altKey ].some( key => key ) ? targetFrame.show() : targetFrame.toggle();

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      return event.preventDefault();
    }
  },
  // Altera componente visível do conteúdo em molduras
  changeFrameContentComponent: {
    value: function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( ![ 'Digit1', 'Digit2', 'Digit3', 'Digit4' ].includes( event.code ) || event.altKey || [ event.shiftKey, event.ctrlKey ].every( key => !key ) ) return;

      // Identificadores
      var targetFrameContent = m.GameScreen.current.frames[ event.code.slice( 'Digit'.length ) - 1 ].content,
          targetComponent =
            event.shiftKey && event.ctrlKey ? targetFrameContent.container?.info.cardCommand :
            event.shiftKey                  ? targetFrameContent.container?.info.cardEffects :
            event.ctrlKey                   ? targetFrameContent.container?.info.cardStats : null;

      // Alteração do componente visível na moldura
      if( targetComponent ) targetFrameContent.toggleVisibleComponent( targetComponent );

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      return event.preventDefault();
    }
  },
  // Filtra exibição de cartas segundo sua atividade
  showCardsByActivity: {
    value: function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( event.code != 'Digit5' ) return;

      // Identifica atividade alvo
      var targetActivity =
        event.shiftKey && event.ctrlKey ? [ 'ended' ] :
        event.shiftKey                  ? [ 'withdrawn' ] :
        event.ctrlKey                   ? [ 'active' ] : [ 'suspended' ];

      // Itera por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Aplica operação para apenas deixar visíveis cartas da atividade alvo

        /// Nas grades do campo
        m.GameMatch.current.environments.field.grids[ parity ].cards.forEach( card => card.visible = card.activity == targetActivity );

        /// Nas bancas
        m.GameMatch.current.environments.pools[ parity ].table.grid.cards.forEach( card => card.visible = card.activity == targetActivity );

        /// Nas reservas
        m.GameMatch.current.environments.pools[ parity ].reserve.grid.cards.forEach( card => card.visible = card.activity == targetActivity );
      }

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      return event.preventDefault();
    }
  },
  // Filtra exibição de cartas segundo propriedades da carta alvo
  showCardsByTargetCardProperties: {
    value: function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( event.code != 'Digit6' ) return;

      // Identificadores
      var matchCards = ( function () {
            // Identificadores
            var matchCards = [],
                { environments } = m.GameMatch.current;

            // Captura de cartas por ambiente em que estão
            for( let parity of [ 'odd', 'even' ] )
              matchCards = matchCards.concat(
                environments.field.grids[ parity ].cards, environments.pools[ parity ].table.grid.cards, environments.pools[ parity ].reserve.grid.cards
              );

            // Retorna cartas na partida
            return matchCards;
          } )(),
          targetCard = matchCards.find( card => card.oCheckCursorOver() );

      // Encerra função caso não haja uma carta alvo
      if( !targetCard ) return;

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      event.preventDefault();

      // Captura escopo alvo
      var scope =
        event.shiftKey ? 'inUse' :
        event.ctrlKey  ? 'attachments' : 'owned';

      // Executa filtro segundo escopo
      switch( scope ) {
        // Para pertences de 'targetCard'
        case 'owned':
          return matchCards.forEach( function ( card ) {
            // Define visibilidade de cartas outras que 'targetCard'
            if( card != targetCard ) card.visible = ( function () {
              // Para entes, oculta 'card' caso não seja um pertence ou não tenha como convocante 'targetCard'
              if( card instanceof m.Being ) return card.isOwned && card.summoner == targetCard;

              // Para equipamentos, oculta 'card' caso não esteja vinculada a 'targetCard', de forma direta ou não
              if( card instanceof m.Equipment ) return targetCard.getAllAttachments( 'external' ).includes( card );

              // Para magias, oculta 'card' caso não tenha como canalizador 'targetCard'
              if( card instanceof m.Magic ) return card.channeler == targetCard;
            } )();
          } );
        // Para vinculados de 'targetCard'
        case 'attachments':
          return matchCards.forEach( function ( card ) {
            // Define visibilidade de cartas outras que 'targetCard'
            if( card != targetCard ) card.visible = ( function () {
              // Mostra 'card' caso seja um vinculado direto de 'targetCard'
              for( let attachment of targetCard.attachments.external )
                if( attachment == card ) return true;

              // Sinaliza que 'card' pode ser omitido
              return false;
            } )();
          } );
        // Para cartas em uso por 'targetCard'
        case 'inUse':
          return matchCards.forEach( function ( card ) {
            // Define visibilidade de cartas outras que 'targetCard'
            if( card != targetCard ) card.visible = ( function () {
              // Para entes, oculta 'card' caso não tenha como convocante 'targetCard'
              if( card instanceof m.Being ) return card.summoner == targetCard;

              // Para outros tipos primitivos, sempre oculta cartas em desuso
              if( !card.isInUse ) return false;

              // Para equipamentos, oculta 'card' caso não esteja vinculada a 'targetCard', de forma direta ou não
              if( card instanceof m.Equipment ) return targetCard.getAllAttachments( 'external' ).includes( card );

              // Para magias, oculta 'card' caso não tenha como canalizador 'targetCard'
              if( card instanceof m.Magic ) return card.channeler == targetCard;
            } )();
          } );
      }
    }
  },
  // Desfaz filtros de exibição de cartas, de modo a mostrar todas
  showAllCards: {
    value: function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( ![ 'Digit5', 'Digit6' ].includes( event.code ) ) return;

      // Itera por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Aplica operação para deixar visíveis todas as cartas

        /// Nas grades do campo
        m.GameMatch.current.environments.field.grids[ parity ].cards.forEach( card => card.visible = true );

        /// Nas bancas
        m.GameMatch.current.environments.pools[ parity ].table.grid.cards.forEach( card => card.visible = true );

        /// Nas reservas
        m.GameMatch.current.environments.pools[ parity ].reserve.grid.cards.forEach( card => card.visible = true );
      }

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      return event.preventDefault();
    }
  },
  // Alterna exibição das seções de cartas
  toggleCardSections: {
    value: function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( event.code != 'Digit9' ) return;

      // Captura escopos alvos
      var scopes =
        event.shiftKey && event.ctrlKey ? [ 'field', 'frame', 'pool' ] :
        event.shiftKey                  ? [ 'frame' ] :
        event.ctrlKey                   ? [ 'field' ] : [ 'pool' ];

      // Define se seções dos escopos devem ser exibidas ou não
      var scopesBoolean = !m.Card.sectionsVisibility[ scopes[0] ];

      // Itera por escopos alvos
      for( let scope of scopes ) {
        // Atualiza exibição das seções em escopo atual
        m.Card.sectionsVisibility[ scope ] = scopesBoolean;

        // Atualiza exibição das seções em cartas do escopo atual
        switch( scope ) {
          case 'field':
            for( let grid of [ 'odd', 'even' ] ) m.GameMatch.current.environments.field.grids[ grid ].cards.forEach(
              card => card.body.updateSectionsVisibility( scope )
            );
            break;
          case 'pool':
            for( let pool of [ 'odd', 'even' ] ) {
              for( let environment of [ 'table', 'reserve' ] ) m.GameMatch.current.environments.pools[ pool ][ environment ].grid.cards.forEach(
                card => card.body.updateSectionsVisibility( scope )
              )
            }
            break;
          case 'frame':
            for( let frame of m.GameScreen.current.frames ) frame.content.container?.body.updateSectionsVisibility( scope );
        }
      }

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      return event.preventDefault();
    }
  }
} );
