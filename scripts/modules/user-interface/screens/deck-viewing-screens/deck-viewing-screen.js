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
  m.events.screenChangeEnd.enter.add( this, setupScreenEntering );

  //// Para configurar saída da tela
  m.events.screenChangeStart.leave.add( this, setupScreenLeaving );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  DeckViewingScreen.init = function ( deckViewingScreen ) {
    // Chama 'init' ascendente
    m.GameScreen.init( deckViewingScreen );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( deckViewingScreen instanceof DeckViewingScreen );

    // Atribuição de propriedades iniciais

    /// Nome
    deckViewingScreen.name = 'deck-viewing-screen';

    /// Plano de fundo
    deckViewingScreen.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'dummy-background' ] );

    /// Tabela de baralhos
    deckViewingScreen.decksTable = new m.GameTable( {
      name: 'decks',
      captionText: 'Lista de Baralhos Montados',
      dataFeed: m.GameUser.current.decks,
      columns: {
        deckName: {
          displayName: 'Nome',
          content: ( deck ) => deck.displayName
        },
        created: {
          displayName: 'Data de Criação',
          content: ( deck ) => new Date( deck.createdDate ).toLocaleString()
        },
        modified: {
          displayName: 'Data de Modificação',
          content: ( deck ) => new Date( deck.modifiedDate ).toLocaleString()
        },
        matches: {
          displayName: 'Partidas',
          content: ( deck ) => deck.matches.total > 9999 ? '> 9999' : deck.matches.total.toString()
        },
        wins: {
          displayName: 'Vitórias',
          content: ( deck ) => deck.matches.wins > 9999 ? '> 9999' : deck.matches.wins.toString()
        },
        draws: {
          displayName: 'Empates',
          content: ( deck ) => deck.matches.draws > 9999 ? '> 9999' : deck.matches.draws.toString()
        },
        losses: {
          displayName: 'Derrotas',
          content: ( deck ) => deck.matches.losses > 9999 ? '> 9999' : deck.matches.losses.toString()
        },
        unfinished: {
          displayName: 'Desconexões',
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
      if( !decksFrame.content.container.editButton ) buildEditButton( decksFrame, this );

      /// Botão de remover
      if( !decksFrame.content.container.removeButton ) buildRemoveButton( decksFrame, this );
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
      var { decksTable } = deckViewingScreen,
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

      // Ajusta posição vertical da tabela na tela
      decksTable.y = ( m.app.pixi.screen.height - deckViewingScreen.infoContainer.height ) * .5 - decksTable.height * .5;

      // Caso tenham relação com o baralho removido, limpa conteúdos das molduras

      /// Moldura de cartas
      if( decksSetCards.includes( cardsFrame.content.container?.source ) ) cardsFrame.content.clear();

      /// Moldura de baralhos
      if( decksFrame.content.container?.source == targetDeck ) decksFrame.content.clear();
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
  }
}

/// Propriedades do protótipo
DeckViewingScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: DeckViewingScreen }
} );

// Funções

/// Configura entrada da tela
function setupScreenEntering() {
  // Identificadores
  var { decksTable, infoContainer } = this;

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

    // Eventos

    /// Adiciona evento de delegação de operações com fileiras do corpo da tabela
    window.addEventListener( 'keydown', controlTableBodyRows );
  }

  // Variáveis globais, para depuração
  if( m.app.isInDevelopment ) [ window.decksTable, window.infoContainer ] = [ this.decksTable, this.infoContainer ];
}

/// Configura saída da tela
function setupScreenLeaving() {
  // Remove eventos 'keydown'
  for( let eventHandler of [ controlTableBodyRows ] ) window.removeEventListener( 'keydown', eventHandler );

  // Remove variáveis globais, se em ambiente de desenvolvimento
  if( m.app.isInDevelopment )
    for( let key of [ 'decksTable', 'infoContainer' ] ) window[ key ] = null;
}

/// Monta botão de edição do baralho selecionado
function buildEditButton( targetFrame, targetTableBody ) {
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

/// Monta botão de remoção do baralho selecionado
function buildRemoveButton( targetFrame, targetTableBody ) {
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
    text: `Realmente desejas remover de tua lista de baralhos esse baralho?`,
    acceptAction: () => targetTableBody.removeRowDeck(),
    removeAfterAction: true
  } ).insert() );

  // Retorna botão
  return removeButton;
}

/// Delega operações com fileiras do corpo da tabela
function controlTableBodyRows( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Identificadores
  var { body: tableBody } = m.GameScreen.current.decksTable.sections,
      { selectedRow } = tableBody,
      selectedRowIndex = tableBody.rows.indexOf( selectedRow );

  // Apenas executa operações caso haja uma fileira selecionada
  if( !selectedRow ) return;

  // Delega operação em função de tecla pressionada
  switch( event.code ) {
    case 'ArrowUp':
      // Caso fileira selecionada seja a primeira, não executa operação
      if( selectedRowIndex == 0 ) return;

      // Altera fileira selecionada para a anterior à atual
      tableBody.changeSelectedRow( tableBody.rows[ selectedRowIndex - 1 ] );

      // Mostra conteúdo do baralho de fileira selecionada
      return tableBody.showRowDeckContent();
    case 'ArrowDown':
      // Caso fileira selecionada seja a última, não executa operação
      if( selectedRowIndex == tableBody.rows.length - 1 ) return;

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
        text: `Realmente desejas remover de tua lista de baralhos esse baralho?`,
        acceptAction: () => tableBody.removeRowDeck(),
        removeAfterAction: true
      } ).insert();
  }
}
