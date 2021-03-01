// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const MainDeck = function ( config ) {
  // Iniciação de propriedades
  MainDeck.init( this );

  // Superconstrutor
  m.Deck.call( this, config );

  // Inclui baralho na lista de baralhos principais do dono
  if( this.owner ) this.owner.decks.main.push( this );
}

/// Propriedades do construtor
Object.defineProperties( MainDeck, {
  // Quantidade máxima de cartas permitidas
  maxCards: {
    value: 30, enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function ( deck ) {
      // Chama 'init' ascendente
      m.Deck.init( deck );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( deck instanceof MainDeck );

      // Atribuição de propriedades iniciais

      /// Baralho coadjuvante vinculado a este baralho
      deck.sideDeck = null;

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
} );

/// Propriedades do protótipo
MainDeck.prototype = Object.create( m.Deck.prototype, {
  // Construtor
  constructor: { value: MainDeck }
} );
