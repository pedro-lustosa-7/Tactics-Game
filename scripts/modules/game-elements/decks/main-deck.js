// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const MainDeck = function ( config = {} ) {
  // Iniciação de propriedades
  MainDeck.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( !config.coinRating || config.coinRating in MainDeck.coinRating );

  // Configurações pré-superconstrutor

  /// Quantidade original de moedas
  if( config.coinRating ) this.coins.base = MainDeck.coinRating[ config.coinRating ];

  // Superconstrutor
  m.Deck.call( this, config );

  // Configurações pós-superconstrutor

  /// Acrescenta ao nome do baralho seu tipo, se necessário
  if( !this.name.endsWith( '-' + this.type ) ) this.name += '-' + this.type;

  /// Inclui baralho na lista de baralhos principais do dono
  if( this.owner ) this.owner.decks.main.push( this );
}

/// Propriedades do construtor
defineProperties: {
  // Quantidade mínima de cartas permitidas
  MainDeck.minCards = 15;

  // Quantidade máxima de cartas permitidas
  MainDeck.maxCards = 30;

  // Classificação monetária
  MainDeck.coinRating = {
    low: 2250, medium: 3000, high: 3750
  };

  // Iniciação de propriedades
  MainDeck.init = function ( deck ) {
    // Chama 'init' ascendente
    m.Deck.init( deck );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( deck instanceof MainDeck );

    // Atribuição de propriedades iniciais

    /// Tipo
    deck.type = 'main-deck';

    /// Baralho coadjuvante vinculado a este baralho
    deck.sideDeck = null;

    /// Atualiza colocação de carta alvo em listas de atividade do baralho
    deck.updateActivityList = function ( eventData ) {
      // Identificadores
      var { eventTarget, formerActivity } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventTarget instanceof m.Card );
        m.oAssert( formerActivity == 'unlinked' || this.cards[ formerActivity ].includes( eventTarget ) );
      }

      // Remove carta da lista de cartas sob sua atividade atual
      this.cards[ formerActivity ]?.splice( this.cards[ formerActivity ].indexOf( eventTarget ), 1 );

      // Adiciona carta à lista de cartas de sua nova atividade
      this.cards[ eventTarget.activity ]?.push( eventTarget );
    }

    // Atribuição de propriedades de 'coins'
    let coins = deck.coins;

    /// Quantidade original de moedas
    coins.base = MainDeck.coinRating.medium;

    // Atribuição de propriedades de 'cards'
    let cards = deck.cards;

    /// Cartas ativas
    cards.active = [];

    /// Cartas suspensas
    cards.suspended = [];

    /// Cartas afastadas
    cards.withdrawn = [];

    /// Cartas findadas
    cards.ended = [];
  }
}

/// Propriedades do protótipo
MainDeck.prototype = Object.create( m.Deck.prototype, {
  // Construtor
  constructor: { value: MainDeck }
} );
