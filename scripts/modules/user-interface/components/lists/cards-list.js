// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CardsList = function ( config ) {
  // Iniciação de propriedades
  CardsList.init( this );

  // Identificadores
  var { type } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'command', 'creature', 'equipment', 'magic' ].includes( type ) );

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Adição do tipo ao nome
  this.name = type + '-' + this.name;

  /// Atribuição do tipo
  this.type = type;

  /// Geração das cartas segundo tipo de lista
  switch( type ) {
    case 'command':
      // Iteração por cartas de comandantes
      for( let card of m.data.cards.commanders ) this.cards.push( this.addChild( new card() ) );
      break;
  }

  /// Configura cartas
  this.cards.config();
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CardsList.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof CardsList );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'cards-list';

    /// Tipo
    component.type = '';

    /// Cartas
    component.cards = [];

    /// Fim da área visível da lista de cartas
    component.displayOffset = 1600;

    // Atribuição de propriedades de 'cards'
    let cards = component.cards;

    // Configurações iniciais para as cartas da lista
    cards.config = function () {
      // Posiciona as cartas da lista
      this.arrange();

      // Itera por cartas
      for( let card of this ) {
        // Define visibilidade padrão das seções da carta
        for( let section of [ 'heading', 'footer' ] ) card.body.front[ section ].visible = m.Card.sectionsVisibility.list;
      }
    }

    // Posiciona as cartas da lista
    cards.arrange = function ( startIndex = 0 ) {
      // Identificadores
      var marginX = 32;

      // Posiciona cartas a partir da do índice inicial
      for( let i = startIndex, previousCard; i < this.length; i++, previousCard = this[ i - 1 ] ) {
        // Captura carta atual
        let currentCard = this[ i ];

        // Posiciona carta atual
        currentCard.x = previousCard ? previousCard.x + previousCard.width + marginX : 0;

        // Define visibilidade da carta
        currentCard.visible = currentCard.x + currentCard.width <= component.displayOffset ? true : false;
      }

      // Posiciona cartas até a do índice inicial
      for( let i = 0, previousCard = this[ this.length - 1 ]; i < startIndex; i++, previousCard = this[ i - 1 ] || this[ 0 ] ) {
        // Captura carta atual
        let currentCard = this[ i ];

        // Posiciona carta atual
        currentCard.x = previousCard.x + previousCard.width + marginX;

        // Define visibilidade da carta
        currentCard.visible = currentCard.x + currentCard.width <= component.displayOffset ? true : false;
      }
    }
  }
}

/// Propriedades do protótipo
CardsList.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CardsList }
} );
