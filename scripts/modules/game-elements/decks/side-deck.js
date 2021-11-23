// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const SideDeck = function ( config = {} ) {
  // Iniciação de propriedades
  SideDeck.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( !config.coinRating || config.coinRating in SideDeck.coinRating );

  // Configurações pré-superconstrutor

  /// Quantidade original de moedas
  if( config.coinRating ) this.coins.base = SideDeck.coinRating[ config.coinRating ];

  // Superconstrutor
  m.Deck.call( this, config );

  // Configurações pós-superconstrutor

  /// Acrescenta ao nome do baralho seu tipo, se necessário
  if( !this.name.endsWith( '-' + this.type ) ) this.name += '-' + this.type;

  /// Inclui baralho na lista de baralhos coadjuvantes do dono
  if( this.owner ) this.owner.decks.side.push( this );
}

/// Propriedades do construtor
defineProperties: {
  // Quantidade mínima de cartas permitidas
  SideDeck.minCards = 0;

  // Quantidade máxima de cartas permitidas
  SideDeck.maxCards = 10;

  // Classificação monetária
  SideDeck.coinRating = {
    low: 800, medium: 1000, high: 1200
  };

  // Iniciação de propriedades
  SideDeck.init = function ( deck ) {
    // Chama 'init' ascendente
    m.Deck.init( deck );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( deck instanceof SideDeck );

    // Atribuição de propriedades iniciais

    /// Tipo
    deck.type = 'side-deck';

    /// Baralho principal vinculado a este baralho
    deck.mainDeck = null;

    // Atribuição de propriedades de 'coins'
    let coins = deck.coins;

    /// Quantidade original de moedas
    coins.base = SideDeck.coinRating.medium;
  }
}

/// Propriedades do protótipo
SideDeck.prototype = Object.create( m.Deck.prototype, {
  // Construtor
  constructor: { value: SideDeck }
} );
