// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Deck = function ( config ) {
  // Identificadores
  var [ name, owner ] = [ config?.name, config?.owner ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( !owner || owner instanceof m.Player );

  // Atribuição de propriedades

  /// Nome
  this.name = name || this.name;

  /// Dono
  this.owner = owner || this.owner;
}

/// Propriedades do construtor
Object.defineProperties( Deck, {
  // Iniciação de propriedades
  init: {
    value: function ( deck ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( deck instanceof Deck );

      // Atribuição de propriedades iniciais

      /// Nome
      deck.name = '';

      /// Dono
      deck.owner = null;

      /// Cartas
      deck.cards = [];

      /// Adiciona cartas ao baralho
      deck.add = function ( ...cards ) {
        // Identificadores
        var deckType = this.constructor;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( cards.every( card => card instanceof m.Card ) );
          m.oAssert( cards.every( card => !card.deck ) );
          m.oAssert( cards.every( card => !card.isEmbedded ) );
          m.oAssert( cards.every( card => !card.attachments?.external.length ) );
        }

        // Encerra função caso cartas a serem adicionadas façam com que baralho ultrapasse seu tamanho máximo
        if( deck.cards.length + cards.length > deckType.maxCards ) return false;

        // Adição das cartas ao baralho
        for( let card of cards ) {
          // Adiciona carta ao baralho
          this.cards.push( card );

          // Vincula baralho à carta
          card.deck = this;

          // Vincula baralho a vinculados e subvinculados embutidos de carta, se aplicável
          if( card.attachments ) {
            for( let attachment of card.attachments.embedded ) {
              attachment.deck = this;
              for( let subAttachment of attachment.attachments.embedded ) subAttachment.deck = this;
            }
          }
        }

        // Formata baralho
        return this.format();
      }

      /// Remove cartas do baralho
      deck.remove = function ( ...cards ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( cards.every( card => card instanceof m.Card ) );
          m.oAssert( cards.every( card => !card.attachments.external.length ) );
        }

        // Remoção de cartas do baralho
        for( let card of cards ) {
          // Filtra cartas para remover apenas as de fato no baralho
          if( card.deck != this ) continue;

          // Remove carta do baralho
          this.cards.splice( this.cards.indexOf( card ), 1 );

          // Remove baralho de carta
          card.deck = null;

          // Remove baralho de vinculados embutidos de carta
          for( let attachment of card.attachments.embedded ) attachment.deck = null;
        }

        // Formata baralho
        return this.format();
      }

      /// Substitui cartas em baralho por outras
      deck.replace = function ( ...cardsSet ) {
        // Identificadores
        var oldCards = cardsSet.map( set => set.old ),
            newCards = cardsSet.map( set => set.new );

        // Validação
        if( m.gameWindow.developmentEnv ) {
          [ oldCards, newCards ].every( card => card instanceof m.Card );
          oldCards.every( card => card.deck == this );
          newCards.every( card => !card.deck );
        }

        // Realiza substituição
        this.remove( ...oldCards ).add( ...newCards );

        // Retorna baralho
        return this;
      }

      /// Permuta cartas entre dois baralhos do dono
      deck.swap = function ( ...cardsSet ) {
        // Identificadores
        var oldCards = cardsSet.map( set => set.old ),
            newCards = cardsSet.map( set => set.new ),
            newCardsDeck = newCards[0].deck;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          [ oldCards, newCards ].every( card => card instanceof m.Card );
          oldCards.every( card => card.deck == this );
          newCards.every( card => card.deck == newCardsDeck );
          newCards.every( card => card.deck.owner == this.owner );
        }

        // Realiza permutação

        /// Remove cartas de seus respectivos baralhos
        newCardsDeck.remove( ...newCards );
        this.remove( ...oldCards );

        /// Adiciona cartas em seus novos baralhos
        newCardsDeck.add( ...oldCards );
        this.add( ...newCards );

        // Retorna baralho
        return this;
      }

      /// Formata baralho
      deck.format = function () {
        /// Ordena cartas
        arrange();

        /// Segmenta cartas
        segment();

        /// Retorna baralho
        return this;

        /// Ordena posição de cartas no baralho
        function arrange() {
          deck.cards.sort( function ( a, b ) {
            // Identificadores
            var cardValues = [];

            // Atribuição de pontuação comparativa
            for( let card of [ a, b ] ) {
              let cardValue = '';

              // Por tipo primitivo
              cardValue +=
                card.content.stats?.command ? '1' :
                card instanceof m.Being     ? '2' :
                card instanceof m.Equipment ? '3' : '0';

              // Por tipo derivado
              switch( cardValue ) {
                // Para criaturas
                case '2':
                  cardValue +=
                    card instanceof m.Human   ? '1' :
                    card instanceof m.Orc     ? '2' :
                    card instanceof m.Elf     ? '3' :
                    card instanceof m.Dwarf   ? '4' :
                    card instanceof m.Halfing ? '5' :
                    card instanceof m.Gnome   ? '6' :
                    card instanceof m.Goblin  ? '7' :
                    card instanceof m.Ogre    ? '8' : '0';
                  break;
                // Para equipamentos
                case '3':
                  cardValue +=
                    card instanceof m.Weapon    ? '1' :
                    card instanceof m.Garment   ? '2' :
                    card instanceof m.Implement ? '3' : '0';
                  break;
                // Para magias
                case '4':
                  cardValue += '0';
                  break;
                default:
                  cardValue += '0';
              }

              // Por valor
              cardValue += card.value;

              // Captura da pontuação da carta
              cardValues.push( Number( cardValue ) );
            }

            return cardValues[0] - cardValues[1];
          } );
        }

        /// Define arranjos de cartas do baralho segundo seu tipo primitivo
        function segment() {
          // Identificadores
          let cards = deck.cards;

          // Definição dos entes
          cards.beings = cards.filter( card => card instanceof m.Being );

          // Definição do comandante
          cards.commander = cards.beings.find( card => card.content.stats?.command ) ?? null;

          // Definição das criaturas
          cards.creatures = cards.commander ? cards.beings.slice().splice( cards.beings.indexOf( cards.commander, 1 ) ) : cards.beings;

          // Definição dos ativos
          cards.assets = cards.filter( card => !cards.beings.includes( card ) );

          // Definição dos equipamentos
          cards.equipments = cards.assets.filter( card => card instanceof m.Equipment );
        }
      }

      // Atribuição de propriedades de 'cards'
      let cards = deck.cards;

      /// Comandante
      cards.commander = null;

      /// Entes
      cards.beings = [];

      /// Criaturas
      cards.creatures = [];

      /// Ativos
      cards.assets = [];

      /// Equipamentos
      cards.equipments = [];

      /// Magias
      cards.magics = [];
    }
  }
} );
