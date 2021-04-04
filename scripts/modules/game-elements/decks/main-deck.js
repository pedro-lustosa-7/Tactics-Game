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
      if( m.app.isInDevelopment ) m.oAssert( deck instanceof MainDeck );

      // Atribuição de propriedades iniciais

      /// Baralho coadjuvante vinculado a este baralho
      deck.sideDeck = null;

      /// Atualiza colocação de carta alvo em listas de atividade do baralho
      deck.updateActivityList = function ( eventData ) {
        // Identificadores
        var formerActivity = eventData.contextData;

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( this instanceof m.Card );
          m.oAssert( formerActivity == 'unlinked' || deck.cards[ formerActivity ].includes( this ) );
        }

        // Remove carta da lista de cartas sob sua atividade atual
        deck.cards[ formerActivity ]?.splice( deck.cards[ formerActivity ].indexOf( this ), 1 );

        // Adiciona carta à lista de cartas de sua nova atividade
        deck.cards[ this.activity ]?.push( this );
      }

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
