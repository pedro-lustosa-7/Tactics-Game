// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DeckViewingScreen = function ( config = {} ) {
  // Iniciação de propriedades
  DeckViewingScreen.init( this );

  // Superconstrutor
  m.GameScreen.call( this, config );

  // Configurações pós-superconstrutor

  /// Eventos

  //// Para configurar entrada da tela
  m.events.screenChangeEnd.enter.add( this, DeckViewingScreen.setupScreenEntering );

  //// Para configurar saída da tela
  m.events.screenChangeStart.leave.add( this, DeckViewingScreen.setupScreenLeaving );
}

/// Propriedades do construtor
defineProperties: {
  // Atalhos da tela
  DeckViewingScreen.shortcuts = [
    {
      description: 'Na tabela de baralhos, editar baralho selecionado',
      trigger: 'Tecla "Enter"',
      combinations: []
    }, {
      description: 'Na tabela de baralhos, remover baralho selecionado',
      trigger: 'Tecla "Delete"',
      combinations: []
    }, {
      description: 'Na tabela de baralhos, manipular fileira acima da selecionada',
      trigger: 'Tecla "Seta para cima"',
      combinations: [
        { description: 'Selecionar fileira' },
        { description: 'Mover fileira selecionada para essa posição', ctrlKey: true }
      ]
    }, {
      description: 'Na tabela de baralhos, manipular fileira abaixo da selecionada',
      trigger: 'Tecla "Seta para baixo"',
      combinations: [
        { description: 'Selecionar fileira' },
        { description: 'Mover fileira selecionada para essa posição', ctrlKey: true }
      ]
    }, {
      description: 'Na tabela de baralhos, manipular primeira fileira',
      trigger: 'Tecla "Home"',
      combinations: [
        { description: 'Selecionar fileira' },
        { description: 'Mover fileira selecionada para essa posição', ctrlKey: true }
      ]
    }, {
      description: 'Na tabela de baralhos, manipular última fileira',
      trigger: 'Tecla "End"',
      combinations: [
        { description: 'Selecionar fileira' },
        { description: 'Mover fileira selecionada para essa posição', ctrlKey: true }
      ]
    }, {
      description: 'Manipular moldura de cartas',
      trigger: 'Tecla "1"',
      combinations: [
        { description: 'Alternar componente de estatísticas', ctrlKey: true },
        { description: 'Alternar componente de efeitos', shiftKey: true },
        { description: 'Alternar componente de comando', ctrlKey: true, shiftKey: true }
      ]
    }, {
      description: 'Manipular moldura de baralhos',
      trigger: 'Tecla "2"',
      combinations: [
        { description: 'Alternar componente de baralho coadjuvante', ctrlKey: true }
      ]
    }, {
      description: 'Alternar visibilidade da designação de cartas',
      trigger: 'Tecla "9"',
      combinations: [
        { description: 'Nas molduras', shiftKey: true }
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
  DeckViewingScreen.init = function ( deckViewingScreen ) {
    // Chama 'init' ascendente
    m.GameScreen.init( deckViewingScreen );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( deckViewingScreen instanceof DeckViewingScreen );

    // Carrega dados de localização do menu de abertura
    let decksTableTexts = m.languages.components.builtDecksTable();

    // Atribuição de propriedades iniciais

    /// Nome
    deckViewingScreen.name = 'deck-viewing-screen';

    /// Plano de fundo
    deckViewingScreen.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'dummy-background' ] );

    /// Tabela de baralhos
    deckViewingScreen.decksTable = new m.GameTable( {
      name: 'decks',
      captionText: decksTableTexts.caption,
      dataFeed: m.GameUser.current.decks,
      columns: {
        deckName: {
          displayName: decksTableTexts.name,
          content: ( deck ) => deck.displayName
        },
        created: {
          displayName: decksTableTexts.created,
          content: ( deck ) => new Date( deck.createdDate ).toLocaleString()
        },
        modified: {
          displayName: decksTableTexts.modified,
          content: ( deck ) => new Date( deck.modifiedDate ).toLocaleString()
        },
        matches: {
          displayName: decksTableTexts.matches,
          content: ( deck ) => deck.matches.total > 9999 ? '> 9999' : deck.matches.total.toString()
        },
        wins: {
          displayName: decksTableTexts.wins,
          content: ( deck ) => deck.matches.wins > 9999 ? '> 9999' : deck.matches.wins.toString()
        },
        draws: {
          displayName: decksTableTexts.draws,
          content: ( deck ) => deck.matches.draws > 9999 ? '> 9999' : deck.matches.draws.toString()
        },
        losses: {
          displayName: decksTableTexts.losses,
          content: ( deck ) => deck.matches.losses > 9999 ? '> 9999' : deck.matches.losses.toString()
        },
        unfinished: {
          displayName: decksTableTexts.disconnects,
          content: ( deck ) => deck.matches.unfinished > 9999 ? '> 9999' : deck.matches.unfinished.toString()
        }
      },
      selectableRows: true,
      orderColumn: true,
      styleData: {
        borderCoverage: 'cell'
      }
    } );

    /// Contedor de informações
    deckViewingScreen.infoContainer = new PIXI.Container();

    /// Utilitários
    deckViewingScreen.utils = {};

    /// Sai da tela atual
    deckViewingScreen.exit = function ( event ) {
      // Valida execução da função se via evento de teclado
      if( event?.type == 'keydown' && event.key != 'Escape' ) return;

      // Altera a tela para a de abertura
      return m.GameScreen.change( new m.OpeningScreen() );
    }

    // Atribuição de propriedades de 'decksTable.sections.body'
    let tableBody = deckViewingScreen.decksTable.sections.body;

    /// Exibe nas molduras conteúdo inicial atinente ao baralho da fileira alvo
    tableBody.showRowDeckContent = function ( targetRow = tableBody.selectedRow ) {
      // Identificadores
      var { cardsFrame, decksFrame } = deckViewingScreen.infoContainer.sections,
          targetDeck = targetRow.source,
          decksSetCards = targetDeck.cards.concat( targetDeck.sideDeck?.cards ?? [] );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.rows.includes( targetRow ) );
        m.oAssert( targetDeck instanceof m.MainDeck );
      }

      // Caso moldura de cartas ainda não mostre uma carta do conjunto de baralhos alvo, mostra sua carta de comandante
      if( !decksSetCards.includes( cardsFrame.content.container?.source ) ) cardsFrame.content.init( targetDeck.cards.commander );

      // Caso moldura de baralhos ainda não mostre o baralho alvo, mostra-o
      if( decksFrame.content.container?.source != targetDeck ) decksFrame.content.init( targetDeck );

      // Adiciona à moldura botões de ação

      /// Botão de editar
      if( !decksFrame.content.container.editButton ) DeckViewingScreen.buildEditButton( decksFrame, this );

      /// Botão de remover
      if( !decksFrame.content.container.removeButton ) DeckViewingScreen.buildRemoveButton( decksFrame, this );
    }

    /// Edita baralho da fileira alvo
    tableBody.editRowDeck = function ( targetRow = tableBody.selectedRow ) {
      // Identificadores
      var targetDeck = targetRow.source;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.rows.includes( targetRow ) );
        m.oAssert( targetDeck instanceof m.MainDeck );
      }

      // Navega para tela de edição de baralhos
      return m.GameScreen.change( new m.DeckBuildingScreen( { mainDeck: targetDeck } ) );
    }

    /// Remove baralho da fileira alvo
    tableBody.removeRowDeck = function ( targetRow = tableBody.selectedRow ) {
      // Identificadores
      var { decksTable, utils } = deckViewingScreen,
          { cardsFrame, decksFrame } = deckViewingScreen.infoContainer.sections,
          targetDeck = targetRow.source,
          decksSetCards = targetDeck.cards.concat( targetDeck.sideDeck?.cards ?? [] ),
          targetDeckIndex = m.GameUser.current.decks.indexOf( targetDeck );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.rows.includes( targetRow ) );
        m.oAssert( targetDeck instanceof m.MainDeck );
      }

      // Remove baralho alvo do arranjo de baralhos de seu jogador
      if( targetDeckIndex != -1 ) m.GameUser.current.decks.splice( targetDeckIndex, 1 );

      // Remove fileira alvo da tabela
      this.removeRow( targetRow );

      // Ajusta posição vertical de componentes da tela

      /// Tabela de baralhos
      decksTable.y = ( m.app.pixi.screen.height - deckViewingScreen.infoContainer.height ) * .5 - decksTable.height * .5;

      /// Contedores de utilitários
      for( let container of [ utils.backContainer, utils.orderContainer ] ) container.y = decksTable.y + decksTable.height * .5 - container.height * .5;

      // Caso tenham relação com o baralho removido, limpa conteúdos das molduras

      /// Moldura de cartas
      if( decksSetCards.includes( cardsFrame.content.container?.source ) ) cardsFrame.content.clear();

      /// Moldura de baralhos
      if( decksFrame.content.container?.source == targetDeck ) decksFrame.content.clear();
    }

    /// Altera ordem da fileira alvo
    tableBody.changeRowOrder = function ( amount, targetRow = tableBody.selectedRow ) {
      // Identificadores
      var currentIndex = this.rows.indexOf( targetRow ),
          targetIndex = currentIndex + amount,
          isSelected = targetRow == this.selectedRow,
          [ userDecks, targetDeck ] = [ m.GameUser.current.decks, targetRow?.source ],
          targetDeckIndex = userDecks.indexOf( targetDeck );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( typeof amount == 'number' );
        m.oAssert( !targetRow || this.rows.includes( targetRow ) );
      }

      // Para caso não haja uma fileira alvo
      if( !targetRow ) {
        // Notifica sobre necessidade de escolher uma fileira
        m.noticeBar.show( 'Não há uma fileira selecionada para sofrer essa operação.', 'red' );

        // Encerra função
        return false;
      }

      // Não executa função caso índice alvo seja igual ao atual
      if( currentIndex == targetIndex ) return false;

      // Não executa função caso índice alvo não seja suportado pelo arranjo de fileiras
      if( targetIndex < 0 || targetIndex >= this.rows.length ) return false;

      // Reposiciona fileira alvo
      this.removeRow( targetRow, true ).addRow( targetRow, targetIndex );

      // No arranjo de baralhos do jogador, reposiciona baralho relativo à fileira
      if( targetDeckIndex != -1 ) userDecks.splice( targetIndex, 0, userDecks.splice( targetDeckIndex, 1 ).pop() );

      // Preserva seleção da fileira alvo, se aplicável
      if( isSelected ) this.changeSelectedRow( targetRow );
    }

    // Atribuição de propriedades de 'infoContainer'
    let infoContainer = deckViewingScreen.infoContainer;

    /// Seções
    infoContainer.sections = {};

    // Atribuição de propriedades de 'infoContainer.sections'
    let infoContainerSections = infoContainer.sections;

    /// Moldura de cartas
    infoContainerSections.cardsFrame = null;

    /// Moldura de baralhos
    infoContainerSections.decksFrame = null;

    // Atribuição de propriedades de 'utils'
    let utils = deckViewingScreen.utils;

    /// Contedor da operação de voltar
    utils.backContainer = new PIXI.Graphics();

    /// Contedor das operações de mudança de ordem dos baralhos
    utils.orderContainer = new PIXI.Graphics();

    // Atribuição de propriedades de 'utils.backContainer'
    let backContainer = utils.backContainer;

    /// Seta de voltar
    backContainer.backArrow = backContainer.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) );

    /// Renderiza contedor
    backContainer.draw = function () {
      // Identificadores
      var { backArrow } = this,
          [ paddingX, paddingY ] = [ 12, 16 ];

      // Limpeza da renderização atual
      this.clear();

      // Renderização do contedor

      /// Preenchimento
      this.beginFill( m.data.colors.semiblack1 );

      /// Confecção
      this.drawRoundedRect( 0, 0, this.width + paddingX, this.height + paddingY, m.data.sizes.buttons.roundedCorners );

      /// Finalização
      this.endFill();

      // Posicionamento da seta de voltar
      backArrow.position.set( this.width * .5 - backArrow.width * .5, this.height * .5 - backArrow.height * .5 );
    }

    // Atribuição de propriedades de 'utils.orderContainer'
    let orderContainer = utils.orderContainer;

    /// Seta de decremento da ordem
    orderContainer.decrementArrow = orderContainer.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) );

    /// Seta de incremento da ordem
    orderContainer.incrementArrow = orderContainer.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) );

    /// Renderiza contedor
    orderContainer.draw = function () {
      // Identificadores
      var { decrementArrow, incrementArrow } = this,
          [ paddingX, paddingY, arrowsMargin ] = [ 12, 8, 12 ];

      // Limpeza da renderização atual
      this.clear();

      // Renderização do contedor

      /// Preenchimento
      this.beginFill( m.data.colors.semiblack1 );

      /// Confecção
      this.drawRoundedRect( 0, 0, this.width + paddingX, this.height * 2 + paddingY + arrowsMargin, m.data.sizes.buttons.roundedCorners );

      /// Finalização
      this.endFill();

      // Posicionamento das setas

      /// De decremento
      decrementArrow.position.set( this.width - decrementArrow.width - paddingX * .5, this.y + decrementArrow.height * .5 + paddingY * .5 );

      /// De Incremento
      incrementArrow.position.set( decrementArrow.x, decrementArrow.y + incrementArrow.height + arrowsMargin );
    }
  }
}

/// Propriedades do protótipo
DeckViewingScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: DeckViewingScreen }
} );

// Métodos não configuráveis de 'DeckViewingScreen'
Object.defineProperties( DeckViewingScreen, {
  // Configura entrada da tela
  setupScreenEntering: {
    value: function () {
      // Identificadores
      var { decksTable, infoContainer, utils } = this;

      // Configurações do contedor de informações
      configInfoContainer: {
        // Identificadores
        let sections = infoContainer.sections,
            { cardsFrame, decksFrame } = sections;

        // Geração das molduras

        /// De cartas
        cardsFrame = infoContainer.addChild( sections.cardsFrame = new m.GameFrame( {
          name: 'frame-1', type: 'fieldFrame', x: 0
        } ) );

        /// De baralhos
        decksFrame = infoContainer.addChild( sections.decksFrame = new m.GameFrame( {
          name: 'frame-2', type: 'deckFrame', x: cardsFrame.x + cardsFrame.width, borders: 'top-bottom-right'
        } ) );

        // Inseri contedor de informações na tela
        this.addChild( infoContainer );

        // Posiciona contedor de informações
        infoContainer.position.set( m.app.pixi.screen.width * .5 - infoContainer.width * .5, m.app.pixi.screen.height - infoContainer.height );
      }

      // Configurações da tabela de baralhos
      configDecksTable: {
        // Identificadores
        let { body: tableBody } = decksTable.sections,
            { rows: bodyRows } = tableBody;

        // Itera por fileiras do corpo da tabela
        for( let row of bodyRows ) {
          // Evento para exibir nas molduras conteúdo inicial atinente ao baralho da fileira alvo
          row.addListener( 'click', tableBody.showRowDeckContent.bind( tableBody, row ) );
        }

        // Inseri tabela de baralhos na tela
        this.addChild( decksTable );

        // Posiciona tabela de baralhos
        decksTable.position.set(
          m.app.pixi.screen.width * .5 - decksTable.width * .5, ( m.app.pixi.screen.height - this.infoContainer.height ) * .5 - decksTable.height * .5
        );

        // Adiciona evento de delegação de operações com fileiras do corpo da tabela
        window.addEventListener( 'keydown', DeckViewingScreen.controlTableBodyRows );
      }

      // Configurações dos utilitários
      configUtils: {
        // Identificadores
        let { backContainer, orderContainer } = utils,
            [ backArrow, decrementArrow, incrementArrow ] = [ backContainer.backArrow, orderContainer.decrementArrow, orderContainer.incrementArrow ],
            marginX = 16;

        // Definição dos textos suspensos

        /// Seta de voltar
        backArrow.hoverText = 'Voltar à tela de abertura.';

        /// Seta de decremento
        decrementArrow.hoverText = 'Subir fileira.';

        /// Seta de incremento
        incrementArrow.hoverText = 'Descer fileira.';

        // Configurações das setas
        for( let arrow of [ backArrow, decrementArrow, incrementArrow ] ) {
          // Tamanho
          arrow.scale.set( .35 );

          // Interatividade
          arrow.buttonMode = arrow.interactive = true;

          // Evento para exibição dos textos suspensos
          arrow.addListener( 'mouseover', m.app.showHoverText );
        }

        // Ajuste da âncora das setas de ordem
        for( let arrow of [ decrementArrow, incrementArrow ] ) arrow.anchor.set( .5 );

        // Rotação das setas

        /// De decremento
        decrementArrow.angle = 90;

        /// De incremento
        incrementArrow.angle = 270;

        // Renderização dos contedores das setas
        for( let container of [ backContainer, orderContainer ] ) container.draw();

        // Inseri utilitários na tela
        this.addChild( backContainer, orderContainer );

        // Posicionamentos

        /// Do contedor de voltar
        backContainer.position.set( decksTable.x - backContainer.width - marginX, decksTable.y + decksTable.height * .5 - backContainer.height * .5 );

        /// Do contedor de ordem
        orderContainer.position.set( decksTable.x + decksTable.width + marginX, decksTable.y + decksTable.height * .5 - orderContainer.height * .5 );

        // Eventos

        /// Da seta de voltar

        //// Emissão do som de voltar
        backArrow.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

        //// Retorno à tela de abertura
        backArrow.addListener( 'click', this.exit );

        /// Da seta de decremento

        //// Emissão do som de clique, em função da existência de uma fileira selecionada
        decrementArrow.addListener(
          'click', () => m.assets.audios.soundEffects[ decksTable.sections.body.selectedRow ? 'click-next' : 'click-deny' ].play()
        );

        //// Decrementa ordem da fileira
        decrementArrow.addListener( 'click', () => decksTable.sections.body.changeRowOrder( -1 ) );

        /// Da seta de incremento

        //// Emissão do som de clique, em função da existência de uma fileira selecionada
        incrementArrow.addListener(
          'click', () => m.assets.audios.soundEffects[ decksTable.sections.body.selectedRow ? 'click-previous' : 'click-deny' ].play()
        );

        //// Incrementa ordem da fileira
        incrementArrow.addListener( 'click', () => decksTable.sections.body.changeRowOrder( 1 ) );
      }

      // Eventos

      /// Adiciona evento de mudança do componente visível do conteúdo em molduras
      window.addEventListener( 'keydown', DeckViewingScreen.changeFrameContentComponent );

      /// Adiciona evento de alternamento da exibição das seções de cartas
      window.addEventListener( 'keydown', DeckViewingScreen.toggleCardSections );

      /// Adiciona evento para mostrar atalhos da tela
      window.addEventListener( 'keydown', this.showScreenShortcuts );

      /// Adiciona evento para sair da tela
      window.addEventListener( 'keydown', this.exit );

      // Variáveis globais, para depuração
      if( m.app.isInDevelopment ) [ window.decksTable, window.infoContainer, window.utils ] = [ decksTable, infoContainer, utils ];
    }
  },
  // Configura saída da tela
  setupScreenLeaving: {
    value: function () {
      // Remove eventos 'keydown'
      for( let eventHandler of [
        DeckViewingScreen.controlTableBodyRows, DeckViewingScreen.changeFrameContentComponent, DeckViewingScreen.toggleCardSections,
        this.showScreenShortcuts, this.exit
      ] )
        window.removeEventListener( 'keydown', eventHandler );

      // Remove variáveis globais, se em ambiente de desenvolvimento
      if( m.app.isInDevelopment )
        for( let key of [ 'decksTable', 'infoContainer', 'utils' ] ) window[ key ] = null;
    }
  },
  // Monta botão de edição do baralho selecionado
  buildEditButton: {
    value: function ( targetFrame, targetTableBody ) {
      // Identificadores
      var frameContainer = targetFrame.content.container,
          editButton = frameContainer.editButton = frameContainer.addChild( new PIXI.Graphics() ),
          buttonsData = m.data.sizes.buttons;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( targetFrame.content.type == 'deck' );

      // Geração do texto
      editButton.bitmap = editButton.addChild( new PIXI.BitmapText(
        'Editar', { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: buttonsData.fontSize }
      ) );

      // Renderização do botão

      /// Preenchimento
      editButton.beginFill( m.data.colors.darkGreen );

      /// Confecção
      editButton.drawRoundedRect( 0, 0, editButton.width + buttonsData.paddingX, editButton.height + buttonsData.paddingY, buttonsData.roundedCorners );

      /// Finalização
      editButton.endFill();

      // Posicionamento do texto
      editButton.bitmap.position.set( editButton.width * .5 - editButton.bitmap.width * .5, editButton.height * .5 - editButton.bitmap.height * .5 );

      // Posicionamento do botão
      editButton.position.set( targetFrame.width * .015, targetFrame.height - editButton.height - 9 );

      // Interatividade
      editButton.buttonMode = editButton.interactive = true;

      // Eventos

      /// Emissão do som de edição
      editButton.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-next' ].play() );

      /// Mudança da tela para a de edição do baralho da moldura alvo
      editButton.addListener( 'click', () => targetTableBody.editRowDeck() );

      // Retorna botão
      return editButton;
    }
  },
  // Monta botão de remoção do baralho selecionado
  buildRemoveButton: {
    value: function ( targetFrame, targetTableBody ) {
      // Identificadores
      var frameContainer = targetFrame.content.container,
          removeButton = frameContainer.removeButton = frameContainer.addChild( new PIXI.Graphics() ),
          buttonsData = m.data.sizes.buttons;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( targetFrame.content.type == 'deck' );

      // Geração do texto
      removeButton.bitmap = removeButton.addChild( new PIXI.BitmapText(
        'Remover', { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: buttonsData.fontSize }
      ) );

      // Renderização do botão

      /// Preenchimento
      removeButton.beginFill( m.data.colors.darkRed );

      /// Confecção
      removeButton.drawRoundedRect( 0, 0, removeButton.width + buttonsData.paddingX, removeButton.height + buttonsData.paddingY, buttonsData.roundedCorners );

      /// Finalização
      removeButton.endFill();

      // Posicionamento do texto
      removeButton.bitmap.position.set( removeButton.width * .5 - removeButton.bitmap.width * .5, removeButton.height * .5 - removeButton.bitmap.height * .5 );

      // Posicionamento do botão
      removeButton.position.set( targetFrame.width - removeButton.width - targetFrame.width * .015, targetFrame.height - removeButton.height - 9 );

      // Interatividade
      removeButton.buttonMode = removeButton.interactive = true;

      // Eventos

      /// Emissão do som de remoção
      removeButton.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

      /// Inserção da modal de confirmação sobre operação de remoção do baralho
      removeButton.addListener( 'click', () => new m.ConfirmationModal( {
        text: `Realmente desejas remover de teus baralhos montados esse baralho?`,
        acceptAction: () => targetTableBody.removeRowDeck(),
        isToRemoveAfterAction: true
      } ).insert() );

      // Retorna botão
      return removeButton;
    }
  },
  // Delega operações com fileiras do corpo da tabela
  controlTableBodyRows: {
    value: function ( event ) {
      // Identificadores
      var { body: tableBody } = m.GameScreen.current.decksTable.sections,
          { selectedRow } = tableBody,
          selectedRowIndex = tableBody.rows.indexOf( selectedRow );

      // Apenas executa operações caso haja fileiras na tabela
      if( !tableBody.rows.length ) return;

      // Para teclas outras que 'Home' e 'End', apenas executa operações caso haja uma fileira selecionada
      if( !selectedRow && ![ 'Home', 'End' ].includes( event.code ) ) return;

      // Delega operação em função de tecla pressionada
      switch( event.code ) {
        case 'Home':
          // Caso tecla 'ctrl' esteja pressionada e haja uma fileira selecionada, move-a para a primeira posição
          if( event.ctrlKey && selectedRow ) return tableBody.changeRowOrder( -selectedRowIndex );

          // Altera fileira selecionada para a primeira da tabela
          tableBody.changeSelectedRow( tableBody.rows[ 0 ] );

          // Mostra conteúdo do baralho de fileira selecionada
          return tableBody.showRowDeckContent();
        case 'End':
          // Caso tecla 'ctrl' esteja pressionada e haja uma fileira selecionada, move-a para a última posição
          if( event.ctrlKey && selectedRow ) return tableBody.changeRowOrder( tableBody.rows.length - 1 - selectedRowIndex );

          // Altera fileira selecionada para a última da tabela
          tableBody.changeSelectedRow( tableBody.rows[ tableBody.rows.length - 1 ] );

          // Mostra conteúdo do baralho de fileira selecionada
          return tableBody.showRowDeckContent();
        case 'ArrowUp':
          // Caso fileira selecionada seja a primeira, não executa operação
          if( selectedRowIndex == 0 ) return;

          // Caso tecla 'ctrl' esteja pressionada, move para cima fileira selecionada
          if( event.ctrlKey ) return tableBody.changeRowOrder( -1 );

          // Altera fileira selecionada para a anterior à atual
          tableBody.changeSelectedRow( tableBody.rows[ selectedRowIndex - 1 ] );

          // Mostra conteúdo do baralho de fileira selecionada
          return tableBody.showRowDeckContent();
        case 'ArrowDown':
          // Caso fileira selecionada seja a última, não executa operação
          if( selectedRowIndex == tableBody.rows.length - 1 ) return;

          // Caso tecla 'ctrl' esteja pressionada, move para baixo fileira selecionada
          if( event.ctrlKey ) return tableBody.changeRowOrder( 1 );

          // Altera fileira selecionada para a posterior à atual
          tableBody.changeSelectedRow( tableBody.rows[ selectedRowIndex + 1 ] );

          // Mostra conteúdo do baralho de fileira selecionada
          return tableBody.showRowDeckContent();
        case 'Enter':
          // Edita baralho de fileira selecionada
          return tableBody.editRowDeck();
        case 'Delete':
          // Remove baralho de fileira selecionada
          return new m.ConfirmationModal( {
            text: `Realmente desejas remover de teus baralhos montados esse baralho?`,
            acceptAction: () => tableBody.removeRowDeck(),
            isToRemoveAfterAction: true
          } ).insert();
      }
    }
  },
  // Altera componente visível do conteúdo em molduras
  changeFrameContentComponent: {
    value: function ( event ) {
      // Desconsidera eventos decorrentes de teclas a continuarem a ser pressionadas
      if( event.repeat ) return;

      // Apenas executa função caso teclas pressionadas sejam válidas
      if( ![ 'Digit1', 'Digit2' ].includes( event.code ) || event.altKey || [ event.shiftKey, event.ctrlKey ].every( key => !key ) ) return;

      // Captura conteúdo da moldura alvo
      var targetFrameContent = ( function () {
        switch( event.code ) {
          case 'Digit1':
            return m.GameScreen.current.infoContainer.sections.cardsFrame.content;
          case 'Digit2':
            return m.GameScreen.current.infoContainer.sections.decksFrame.content;
        }
      } )();

      // Identifica conteúdo alvo
      var targetComponent = ( function () {
        switch( targetFrameContent?.type ) {
          case 'card':
            return event.shiftKey && event.ctrlKey ? targetFrameContent.container.info.cardCommand :
                   event.shiftKey                  ? targetFrameContent.container.info.cardEffects :
                   event.ctrlKey                   ? targetFrameContent.container.info.cardStats : null;
          case 'deck':
            return event.shiftKey ? targetFrameContent.container.components.validation :
                   event.ctrlKey  ? targetFrameContent.container.components.sideDeck : null;
          default:
            return null;
        }
      } )();

      // Alteração do componente visível na moldura
      if( targetComponent ) targetFrameContent.toggleVisibleComponent( targetComponent );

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
      if( event.code != 'Digit9' || !event.shiftKey ) return;

      // Atualiza exibição das seções de cartas no escopo de molduras
      m.Card.sectionsVisibility.frame = !m.Card.sectionsVisibility.frame;

      // Reflete atualização para carta na moldura de cartas
      m.GameScreen.current.infoContainer.sections.cardsFrame.content.container?.body.updateSectionsVisibility( 'frame' );

      // Impede que teclas do evento acionem funcionalidades próprias do navegador
      return event.preventDefault();
    }
  }
} );
