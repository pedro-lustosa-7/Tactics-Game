// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Deck = function ( config ) {
  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.name );
    m.oAssert( !config.owner || config.owner instanceof m.Player );
  }

  // Atribuição de propriedades

  /// Nome, dono
  for( let configName of [ 'name', 'owner' ] ) this[ configName ] = config[ configName ] || this[ configName ];
}

/// Propriedades do construtor
Object.defineProperties( Deck, {
  // Iniciação de propriedades
  init: {
    value: function ( deck ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( deck instanceof Deck );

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
        if( m.app.isInDevelopment ) {
          m.oAssert( cards.every( card => card instanceof m.Card ) );
          m.oAssert( cards.every( card => !card.deck ) );
          m.oAssert( cards.every( card => !card.isEmbedded ) );
          m.oAssert( cards.every( card => !card.attachments.external.length ) );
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
          for( let attachment of card.attachments.embedded ) {
            attachment.deck = this;
            for( let subAttachment of attachment.attachments.embedded ) subAttachment.deck = this;
          }
        }

        // Formata baralho
        return this.format();
      }

      /// Remove cartas do baralho
      deck.remove = function ( ...cards ) {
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
        if( m.app.isInDevelopment ) {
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
        if( m.app.isInDevelopment ) {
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

      /// Valida baralho ou conjunto de baralhos
      deck.validate = function ( sideDeck ) {
        // Identificadores
        var cards = this.cards,
            [ commander, creatures ] = [ cards.commander, cards.creatures ],
            isMainDeck = this instanceof m.MainDeck;

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( !sideDeck || ( isMainDeck && sideDeck instanceof m.SideDeck && this.owner == sideDeck.owner ) );
          m.oAssert( isMainDeck ? commander : !commander );
        }

        // Valida quantidade máxima de cartas iguais no(s) baralho(s)
        if( !validateRepeatedCards() ) return false;

        // Para caso baralho seja o principal
        if( isMainDeck ) {
          // Invalida baralho caso seja encontrado mais de um comandante
          if( creatures.find( creature => creature.content.stats.command ) ) return false;

          // Valida comando de seu comandante
          if( !validateCommand() ) return false;
        }

        // Retorna baralho
        return this;

        // Valida quantidade máxima de cartas iguais no(s) baralho(s)
        function validateRepeatedCards() {
          // Identificadores
          var cardsAmount = {},
              cardsToValidate = sideDeck ? cards.concat( sideDeck.cards ) : cards;

          // Itera pelas cartas do(s) baralho(s)
          for( let card of cardsToValidate ) {
            // Define dados de carta atual, caso isso ainda não tenha sido feito
            cardsAmount[ card.name ] ??= {
              amount: 0, max: getModifierRarity( card )
            };

            // Incrementa quantidade da carta alvo no baralho, e, caso ela tenha ultrapassado seu máximo permitido, invalida baralho
            if( ++cardsAmount[ card.name ].amount > cardsAmount[ card.name ].max ) return false;
          }

          // Sinaliza que validação foi concluída com sucesso
          return true;

          // Retorna quantidade máxima permitida de cartas iguais da carta alvo, segundo sua raridade
          function getModifierRarity( card ) {
            switch( card.content.typeset.rarity ) {
              case 'common':
                return 4;
              case 'uncommon':
                return 3;
              case 'rare':
                return 2;
              case 'unique':
                return 1;
            }
          }
        }

        // Valida comando de comandantes
        function validateCommand() {
          // Identificadores
          var commandScopes = commander.content.stats.command.scopes;

          // Iteração de propriedades de 'commandScopes'
          for( let key in commandScopes ) {
            switch( key ) {
              // Criatura, equipamento e magia
              case 'creature':
              case 'equipment':
              case 'magic': {
                // Identificadores
                let primitiveType = cards[ key + 's' ];

                // Validação da quantidade mínima e máxima do valor alvo no baralho
                if( primitiveType.length < commandScopes[ key ].min || primitiveType.length > commandScopes[ key ].max ) return false;
                break;
              }
              // Raça
              case 'race':
                if( !validateScope( key ) ) return false;
                break;
              // Atuação e experiência
              case 'role':
              case 'experience':
                for( let subKey in commandScopes[ key ] ) if( !validateScope( key, subKey ) ) return false;
            }
          }

          // Sinaliza que validação foi concluída com sucesso
          return true;

          // Valida escopo de comando
          function validateScope( ...keys ) {
            // Identificadores
            var scopeKey = keys.reduce( ( accumulator, current ) => accumulator[ current ], commandScopes ),
                creatureValues = creatures.map(
                  creature => keys.reduce( ( accumulator, current ) => accumulator[ current ], creature.content.typeset )
                ),
                sideDeckCreatureValues = sideDeck?.cards.creatures.map(
                  creature => keys.reduce( ( accumulator, current ) => accumulator[ current ], creature.content.typeset )
                ),
                joinsScopeKey = commandScopes.joins[ keys.join( '.' ) ],
                joinsCounter = -1;

            // Validação por valor
            for( let value in scopeKey ) {
              // Identificadores
              let scopeValue = scopeKey[ value ],
                  creaturesFromValue = creatureValues.filter( creatureValue => creatureValue == value ),
                  sideDeckCreaturesFromValue = sideDeckCreatureValues?.filter( creatureValue => creatureValue == value );

              // Incrementa contador de junções caso o baralho contenha criaturas com o valor alvo
              if( creaturesFromValue.length ) joinsCounter++;

              // Validação da quantidade mínima e máxima do valor alvo no baralho
              if( creaturesFromValue.length < scopeValue.min || creaturesFromValue.length > scopeValue.max ) return false;

              // Se aplicável, validação de valores permitidos no baralho coadjuvante
              if( scopeValue.max == 0 && sideDeckCreaturesFromValue?.length ) return false;
            }

            // Validação da quantidade mínima e máxima de junções do valor a existir no baralho
            if( ( joinsScopeKey.min && joinsCounter < joinsScopeKey.min ) || joinsCounter > joinsScopeKey.max ) return false;

            // Sinaliza que validação foi concluída com sucesso
            return true;
          }
        }
      }

      /// Vincula baralho principal com coadjuvante
      deck.attach = function ( attachmentDeck ) {
        // Identificadores
        var mainDeck = this instanceof m.MainDeck ? this : attachmentDeck,
            sideDeck = this instanceof m.SideDeck ? this : attachmentDeck;

        // Se conjunto de baralhos for inválido, encerra função
        if( !mainDeck.validate( sideDeck ) ) return false;

        // Vinculamento entre os baralhos
        [ mainDeck.sideDeck, sideDeck.mainDeck ] = [ sideDeck, mainDeck ];

        // Retorna baralho alvo
        return this;
      }

      /// Desvincula baralho principal de coadjuvante
      deck.detach = function () {
        // Desvinculamento para caso alvo seja o baralho principal
        if( this instanceof m.MainDeck && this.sideDeck ) this.sideDeck = this.sideDeck.mainDeck = null

        // Desvinculamento para caso alvo seja o baralho coadjuvante
        else if( this instanceof m.SideDeck && this.mainDeck ) this.mainDeck = this.mainDeck.sideDeck = null;

        // Retorna baralho alvo
        return this;
      }

      // Atribuição de propriedades de 'cards'
      let cards = deck.cards;

      /// Comandante
      cards.commander = undefined;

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
