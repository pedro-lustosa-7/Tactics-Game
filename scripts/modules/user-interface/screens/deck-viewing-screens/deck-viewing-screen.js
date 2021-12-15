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
          content: () => '0'
        },
        defeats: {
          displayName: 'Derrotas',
          content: () => '0'
        },
        draws: {
          displayName: 'Empates',
          content: () => '0'
        },
        wins: {
          displayName: 'Vitórias',
          content: () => '0'
        }
      },
      orderColumn: true
    } );

    /// Contedor de informações
    deckViewingScreen.infoContainer = new PIXI.Container();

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

  // Configurações da tabela de baralhos
  configDecksTable: {
    // Inseri tabela de baralhos na tela
    this.addChild( decksTable );
  }

  // Configurações do contedor de informações
  configInfoContainer: {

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
