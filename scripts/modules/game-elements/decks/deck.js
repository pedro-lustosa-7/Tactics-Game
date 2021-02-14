// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Deck = function ( config ) {
  // Identificadores
  var [ name, owner ] = [ config?.name, config?.owner ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( !owner || owner instanceof m.Player );
  }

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

      /// Indica se baralho está editável
      deck.isEditable = true;

      /// Adiciona cartas ao baralho
      deck.add = function ( ...cards ) {
        // Identificadores
        var deckType = this.constructor;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( cards.every( card => card instanceof m.Card ) );
          m.oAssert( cards.every( card => !card.owner || card.owner == this.owner ) );
          m.oAssert( cards.every( card => !card.isEmbedded ) );
          m.oAssert( cards.every( card => !card.attachments.external.length ) );
        }

        // Encerra função se baralho não estiver editável
        if( !this.isEditable ) return false;

        // Encerra função caso cartas a serem adicionadas façam com que baralho ultrapasse seu tamanho máximo
        if( deck.cards.length + cards.length > deckType.maxCards ) return false;

        // Adição das cartas ao baralho
        for( let card of cards ) {
          // Adiciona carta ao baralho
          this.cards.push( card );

          // Vincula baralho à carta
          card.deck = this;

          // Se ainda sem, define dono de carta e de seus vinculados embutidos
          if( this.owner && !card.owner ) {
            // Dono de carta
            card.owner = this.owner;

            // Dono dos vinculados embutidos de carta
            for( let attachment of card.attachments.embedded ) attachment.owner = this.owner;
          }
        }

        // Retorna cartas atualmente no baralho
        return this.cards;
      }

      /// Remove cartas do baralho
      deck.remove = function ( ...cards ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( cards.every( card => card instanceof m.Card ) );
          m.oAssert( cards.every( card => card.owner == this.owner ) );
          m.oAssert( cards.every( card => !card.attachments.external.length ) );
        }

        // Encerra função se baralho não estiver editável
        if( !this.isEditable ) return false;

        // Remoção de cartas do baralho
        for( let card of cards ) {
          // Filtra cartas para remover apenas as de fato no baralho
          if( card.deck != this ) continue;

          // Remove carta do baralho
          this.cards.splice( this.cards.indexOf( card ), 1 );

          // Remove vínculo de carta com o baralho
          card.deck = null;
        }

        // Retorna cartas atualmente no baralho
        return this.cards;
      }

      /// Valida baralho
      deck.validate = function () {

      }

      /// Encerra edição do baralho
      deck.close = function () {

      }
    }
  }
} );
