// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const SideDeck = function ( config ) {
  // Iniciação de propriedades
  SideDeck.init( this );

  // Superconstrutor
  m.Deck.call( this, config );

  // Inclui baralho na lista de baralhos coadjuvantes do dono
  if( this.owner ) this.owner.decks.side.push( this );
}

/// Propriedades do construtor
Object.defineProperties( SideDeck, {
  // Quantidade máxima de cartas permitidas
  maxCards: {
    value: 10, enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function ( deck ) {
      // Chama 'init' ascendente
      m.Deck.init( deck );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( deck instanceof SideDeck );

      // Atribuição de propriedades iniciais

      /// Baralho principal vinculado a este baralho
      deck.mainDeck = null;
    }
  }
} );

/// Propriedades do protótipo
SideDeck.prototype = Object.create( m.Deck.prototype, {
  // Construtor
  constructor: { value: SideDeck }
} );
