// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Deck = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.name );
    m.oAssert( !config.coinRating || config.coinRating in this.constructor.coinRating );
  }

  // Atribuição de propriedades

  /// Nome
  this.name = config.name.endsWith( '-' + this.type ) ? config.name : config.name + '-' + this.type;

  /// Quantidade original de moedas
  if( config.coinRating ) this.coins.base = this.constructor.coinRating[ config.coinRating ];

  /// Quantidade máxima de moedas
  this.coins.max = this.coins.base;
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Deck.init =function ( deck ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( deck instanceof Deck );

    // Atribuição de propriedades iniciais

    /// Nome
    deck.name = '';

    /// Tipo
    deck.type = '';

    /// Moedas
    deck.coins = {};

    /// Dono
    deck.owner = null;

    /// Cartas
    deck.cards = [];

    /// Adiciona cartas ao baralho
    deck.add = function ( cards, config = { shortCircuit: true, skipMinDeckCards: true, skipMinCommandCards: true } ) {
      // Identificadores
      var isMainDeck = this instanceof m.MainDeck;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( cards.every( card => card instanceof m.Card ) );
        m.oAssert( cards.every( card => card.activity == 'unlinked' ) );
        m.oAssert( cards.every( card => !card.deck ) );
        m.oAssert( cards.every( card => !card.isToken ) );
        m.oAssert( cards.every( card => !card.isEmbedded ) );
        m.oAssert( cards.every( card => !card.attachments.external.length ) );
      }

      // Adição das cartas ao baralho
      for( let card of cards ) {
        // Adiciona carta ao baralho
        this.cards.push( card );

        // Atualiza quantidade de moedas gastas do baralho
        this.coins.spent += card.coins.current;

        // Vincula baralho à carta
        card.deck = this;
      }

      // Formata baralho
      this.format();

      // Caso não se tenha requerido validação, retorna cartas adicionadas
      if( config.skipValidation ) return cards;

      // Valida cartas
      let validation = isMainDeck ? this.validate( config ) : this.mainDeck.validate( config );

      // Caso baralho não esteja válido, remove cartas adicionadas
      if( !validation.isValid ) this.remove( cards );

      // Retorna objeto de validação
      return validation;
    }

    /// Remove cartas do baralho
    deck.remove = function ( cards ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( cards.every( card => card instanceof m.Card ) );
        m.oAssert( cards.every( card => !card.attachments.external.length ) );
      }

      // Remoção de cartas do baralho
      for( let card of cards ) {
        // Filtra cartas para remover apenas as de fato no baralho
        if( card.deck != this ) continue;

        // Remove carta do baralho
        this.cards.splice( this.cards.indexOf( card ), 1 );

        // Atualiza quantidade de moedas gastas do baralho
        this.coins.spent -= card.coins.current;

        // Remove baralho de carta
        card.deck = null;
      }

      // Formata baralho
      this.format();

      // Retorna cartas removidas
      return cards;
    }

    /// Substitui cartas em baralho por outras
    deck.replace = function ( cardsSet ) {
      // Identificadores
      var [ oldCards, newCards ] = [ cardsSet.map( set => set.old ), cardsSet.map( set => set.new ) ];

      // Validação
      if( m.app.isInDevelopment ) {
        [ oldCards, newCards ].every( card => card instanceof m.Card );
        oldCards.every( card => card.deck == this );
        newCards.every( card => !card.deck );
      }

      // Realiza substituição

      /// Remoção das cartas atuais
      this.remove( oldCards );

      /// Adição das novas cartas, e captura do objeto de validação
      let validation = this.add( newCards );

      // Caso novas cartas não tenham validado o baralho, readiciona cartas antigas
      if( !validation.isValid ) this.add( oldCards, { skipValidation: true } );

      // Retorna objeto de validação
      return validation;
    }

    /// Permuta cartas entre dois baralhos do dono
    deck.swap = function ( cardsSet ) {
      // Identificadores
      var [ oldCards, newCards ] = [ cardsSet.map( set => set.old ), cardsSet.map( set => set.new ) ],
          newCardsDeck = newCards[0].deck;

      // Validação
      if( m.app.isInDevelopment ) {
        [ oldCards, newCards ].every( card => card instanceof m.Card );
        oldCards.every( card => card.deck == this );
        newCards.every( card => card.deck == newCardsDeck );
        newCards.every( card => card.deck.owner == this.owner );
      }

      // Remove cartas de seus respectivos baralhos

      /// Baralho de referência
      newCardsDeck.remove( newCards );

      /// Baralho atual
      this.remove( oldCards );

      // Adiciona cartas em seus novos baralhos, e captura objeto de validação

      /// Baralho de referência
      newCardsDeck.add( oldCards, { skipValidation: true } );

      /// Baralho atual
      let validation = this.add( newCards );

      // Caso permutação não tenha sido valida, readiciona cartas em seus baralhos originais
      if( !validation.isValid ) {
        // Baralho de referência
        newCardsDeck.add( newCards, { skipValidation: true } );

        // Baralho atual
        this.add( oldCards, { skipValidation: true } );
      }

      // Retorna objeto de validação
      return validation;
    }

    /// Limpa baralho
    deck.clear = function () {
      // Remove todas as cartas do baralho
      return this.remove( this.cards );
    }

    /// Formata baralho
    deck.format = function () {
      // Ordena cartas
      arrange();

      // Segmenta cartas
      segment();

      // Retorna baralho
      return this;

      // Funções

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
              card instanceof m.Equipment ? '3' :
              card instanceof m.Magic     ? '4' : '0';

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
                cardValue +=
                  card instanceof m.Metoth   ? '1' :
                  card instanceof m.Enoth    ? '2' :
                  card instanceof m.Powth    ? '3' :
                  card instanceof m.Voth     ? '4' :
                  card instanceof m.Faoth    ? '5' : '0';
                break;
              // Para comandantes e casos imprevistos
              default:
                cardValue += '0';
            }

            // Por ordem em grades
            cardValue += 100 + card.gridOrder;

            // Captura da pontuação da carta
            cardValues.push( Number( cardValue ) );
          }

          // Compara valor da primeira carta com a segunda, e as ordena crescentemente
          return cardValues[0] - cardValues[1];
        } );
      }

      /// Define arranjos de cartas do baralho segundo seu tipo primitivo
      function segment() {
        // Identificadores
        var cards = deck.cards;

        // Definição dos entes
        cards.beings = cards.filter( card => card instanceof m.Being );

        // Definição do comandante
        cards.commander = cards.beings.find( card => card.content.stats?.command );

        // Definição das criaturas
        cards.creatures = cards.commander ?
          cards.beings.slice( 0, cards.beings.indexOf( cards.commander ) ).concat( cards.beings.slice( cards.beings.indexOf( cards.commander ) + 1 ) ) :
          cards.beings;

        // Definição dos ativos
        cards.assets = cards.filter( card => !cards.beings.includes( card ) );

        // Definição dos equipamentos
        cards.equipments = cards.assets.filter( card => card instanceof m.Equipment );

        // Definição das magias
        cards.magics = cards.assets.filter( card => card instanceof m.Magic );
      }
    }

    // Atribuição de propriedades de 'coins'
    let coins = deck.coins;

    /// Quantidade original de moedas
    coins.base = 0;

    /// Quantidade máxima de moedas
    coins.max = 0;

    /// Quantidade gasta de moedas
    coins.spent = 0;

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
