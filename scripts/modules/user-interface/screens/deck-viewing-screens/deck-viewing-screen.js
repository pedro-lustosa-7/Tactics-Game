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

    /// Tabela de baralhos
    deckViewingScreen.decksTable = new m.GameTable( {
      name: 'decks',
      captionText: 'Tabela de Baralhos',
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
          content: ( deck ) => deck.matches.total.toString()
        },
        wins: {
          displayName: 'Vitórias',
          content: ( deck ) => deck.matches.wins.toString()
        },
        draws: {
          displayName: 'Empates',
          content: ( deck ) => deck.matches.draws.toString()
        },
        losses: {
          displayName: 'Derrotas',
          content: ( deck ) => deck.matches.losses.toString()
        },
        unfinished: {
          displayName: 'Desconexões',
          content: ( deck ) => deck.matches.unfinished.toString()
        }
      },
      orderColumn: true
    } );

    /// Contedor de informações
    deckViewingScreen.infoContainer = new PIXI.Container();

    // Atribuição de propriedades de 'decksTable'
    let decksTable = deckViewingScreen.decksTable;

    /// Fileira selecionada
    decksTable.selectedRow = null;

    /// Altera fileira selecionada para a passada
    decksTable.changeSelectedRow = function ( targetRow ) {
      // Identificadores
      var currentSelectedRow = this.selectedRow;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( this.sections.body.rows.includes( targetRow ) );

      // Não executa função se fileira alvo já for a selecionada
      if( currentSelectedRow == targetRow ) return targetRow;

      // Redefinição da cor da fileira atualmente selecionada para a original, se aplicável
      if( currentSelectedRow ) this.drawBodyRow( currentSelectedRow );

      // Alteração da fileira selecionada
      this.selectedRow = targetRow;

      // Ajuste da cor da nova fileira selecionada
      this.drawBodyRow( targetRow, m.data.colors.lightBlue );

      // Retorna fileira selecionada
      return targetRow;
    }

    decksTable.showRowDeckContent = function ( targetRow ) {
      // Identificadores
      var targetDeck = targetRow.source,
          { cardsFrame, decksFrame } = deckViewingScreen.infoContainer.sections,
          decksSetCards = targetDeck?.cards.concat( targetDeck.sideDeck?.cards ?? [] );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.sections.body.rows.includes( targetRow ) );
        m.oAssert( targetDeck instanceof m.MainDeck );
      }

      // Caso moldura de cartas ainda não mostre uma carta do conjunto de baralhos alvo, mostra sua carta de comandante
      if( !decksSetCards.includes( cardsFrame.content.container?.source ) ) cardsFrame.content.init( targetDeck.cards.commander );

      // Caso moldura de baralhos ainda não mostre o baralho alvo, mostra-o
      if( decksFrame.content.container?.source != targetDeck ) decksFrame.content.init( targetDeck );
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
    let { heading: tableHeading, body: tableBody } = decksTable.sections,
        { rows: bodyRows, columns: bodyColumns } = tableBody;

    // Itera por fileiras do corpo da tabela
    for( let row of bodyRows ) {
      // Torna fileira interativa
      row.buttonMode = row.interactive = true;

      // Eventos

      /// Para emitir som ao clicar em fileira alvo
      row.addListener( 'click', playRowClickSound.bind( this, row ) );

      /// Para alterar fileira selecionada para a alvo
      row.addListener( 'click', decksTable.changeSelectedRow.bind( decksTable, row ) );

      /// Para exibir nas molduras conteúdo inicial atinente ao baralho da fileira alvo
      row.addListener( 'click', decksTable.showRowDeckContent.bind( decksTable, row ) );
    }

    // Inseri tabela de baralhos na tela
    this.addChild( decksTable );

    // Posiciona tabela de baralhos
    decksTable.position.set(
      m.app.pixi.screen.width * .5 - decksTable.width * .5, ( m.app.pixi.screen.height - this.infoContainer.height ) * .5 - decksTable.height * .5
    );
  }

  // Variáveis globais, para depuração
  if( m.app.isInDevelopment ) [ window.decksTable, window.infoContainer ] = [ this.decksTable, this.infoContainer ];
}

/// Configura saída da tela
function setupScreenLeaving() {
  // Remove variáveis globais, se em ambiente de desenvolvimento
  if( m.app.isInDevelopment )
    for( let key of [ 'decksTable', 'infoContainer' ] ) window[ key ] = null;
}

/// Emite som ao clicar em fileira
function playRowClickSound( targetRow ) {
  // Identificadores
  var { decksTable } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( decksTable.sections.body.rows.includes( targetRow ) );

  // Emite som em função de se fileira alvo já está selecionada ou não
  return m.assets.audios.soundEffects[ decksTable.selectedRow == targetRow ? 'click-deny' : 'click-next' ].play();
}
