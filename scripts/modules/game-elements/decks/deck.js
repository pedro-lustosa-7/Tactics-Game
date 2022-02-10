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

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = config.name.endsWith( '-' + this.type ) ? config.name : config.name + '-' + this.type;

  /// Quantidade original de moedas
  if( config.coinRating ) this.coins.base = this.constructor.coinRating[ config.coinRating ];

  /// Quantidade máxima de moedas
  this.coins.max = this.coins.base;

  // Eventos

  /// Para ajustar moedas do baralho e de suas cartas
  m.events.deckChangeEnd.any.add( this, ( eventData ) => this.adjustDeckCoins( eventData ) );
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
    deck.add = function ( cards, skipValidation = false ) {
      // Identificadores
      var validationConfig = { shortCircuit: true, skipMinDeckCards: true, skipMinCommandCards: true },
          mainDeck = this.type == 'main-deck' ? this : this.mainDeck;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( mainDeck );
        m.oAssert( cards.every( card => card instanceof m.Card ) );
        m.oAssert( cards.every( card => card.activity == 'unlinked' ) );
        m.oAssert( cards.every( card => !card.deck ) );
        m.oAssert( cards.every( card => !card.isToken ) );
        m.oAssert( cards.every( card => !card.isEmbedded ) );
        m.oAssert( cards.every( card => !card.attachments.external.length ) );
        m.oAssert( cards.every( card => !card.content.stats.command || ( this == mainDeck && !this.cards.commander ) ) );
      }

      // Não executa função caso não haja cartas a serem adicionadas
      if( !cards.length ) return cards;

      // Sinaliza início da adição de cartas
      m.events.deckChangeStart.add.emit( this, { cards: cards } );

      // Adição das cartas ao baralho
      for( let card of cards ) {
        // Adiciona carta ao baralho
        this.cards.push( card );

        // Vincula baralho à carta
        card.deck = this;
      }

      // Formata baralho
      this.format();

      // Atualiza data de modificação
      mainDeck.modifiedDate = new Date().toISOString();

      // Sinaliza fim da adição de cartas
      m.events.deckChangeEnd.add.emit( this, { cards: cards } );

      // Caso não se tenha requerido validação, retorna cartas adicionadas
      if( skipValidation ) return cards;

      // Valida cartas
      let validation = this.validate( validationConfig );

      // Caso baralho esteja inválido, remove cartas adicionadas
      if( !validation.isValid ) this.remove( cards );

      // Retorna objeto de validação
      return validation;
    }

    /// Remove cartas do baralho
    deck.remove = function ( cards ) {
      // Identificadores
      var mainDeck = this.type == 'main-deck' ? this : this.mainDeck,
          cardsToRemove = cards.filter( card => card.deck == this ),
          removedCards = cardsToRemove.slice();

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( mainDeck );
        m.oAssert( cards.every( card => card instanceof m.Card ) );
        m.oAssert( cards.every( card => !card.attachments.external.length ) );
      }

      // Não executa função caso não haja cartas a serem removidas
      if( !cardsToRemove.length ) return cards;

      // Sinaliza início da remoção de cartas
      m.events.deckChangeStart.remove.emit( this, { cards: cardsToRemove } );

      // Remoção de cartas do baralho
      while( cardsToRemove.length ) {
        // Identificadores
        let targetCard = cardsToRemove.shift();

        // Remove carta do baralho
        this.cards.splice( this.cards.indexOf( targetCard ), 1 );

        // Remove baralho de carta
        targetCard.deck = null;
      }

      // Formata baralho
      this.format();

      // Atualiza data de modificação
      mainDeck.modifiedDate = new Date().toISOString();

      // Sinaliza fim da remoção de cartas
      m.events.deckChangeEnd.remove.emit( this, { cards: removedCards } );

      // Retorna cartas passadas
      return cards;
    }

    /// Substitui cartas em baralho por outras
    deck.replace = function ( cardsSet, skipValidation = false ) {
      // Identificadores
      var { old: oldCards, new: newCards } = cardsSet;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( [ oldCards, newCards ].flat().every( card => card instanceof m.Card ) );
        m.oAssert( oldCards.every( card => card.deck == this ) );
        m.oAssert( newCards.every( card => !card.deck ) );
      }

      // Remove cartas atuais
      this.remove( oldCards );

      // Adiciona novas cartas
      this.add( newCards, true );

      // Caso não se tenha requerido validação, retorna conjunto de cartas
      if( skipValidation ) return cardsSet;

      // Valida baralho, e captura seu objeto de validação
      let validation = this.validate( { shortCircuit: true, skipMinDeckCards: true } );

      // Caso baralho esteja inválido, desfaz a substituição
      if( !validation.isValid ) this.replace( { old: newCards, new: oldCards }, true );

      // Retorna objeto de validação
      return validation;
    }

    /// Permuta cartas entre dois baralhos
    deck.swap = function ( cardsSet, skipValidation = false ) {
      // Identificadores
      var { old: oldCards, new: newCards } = cardsSet,
          newCardsDeck = newCards[0].deck,
          validationArray = [];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( [ oldCards, newCards ].flat().every( card => card instanceof m.Card ) );
        m.oAssert( oldCards.every( card => card.deck == this ) );
        m.oAssert( newCards.every( card => card.deck == newCardsDeck ) );
        m.oAssert( this != newCardsDeck );
      }

      // Remove cartas de seus respectivos baralhos

      /// Baralho atual
      this.remove( oldCards );

      /// Baralho de referência
      newCardsDeck.remove( newCards );

      // Adiciona cartas em seus novos baralhos

      /// Baralho atual
      this.add( newCards, true );

      /// Baralho de referência
      newCardsDeck.add( oldCards, true );

      // Caso não se tenha requerido validação, retorna conjunto de cartas
      if( skipValidation ) return cardsSet;

      // Valida baralhos, e captura seu objeto de validação
      for( let deck of [ this, newCardsDeck ] ) validationArray.push( deck.validate( { shortCircuit: true, skipMinDeckCards: true } ) );

      // Caso ao menos um dos baralhos esteja inválido, desfaz a permutação
      if( validationArray.some( validation => !validation.isValid ) ) this.swap( { old: newCards, new: oldCards }, true );

      // Retorna arranjo de validação
      return validationArray;
    }

    /// Limpa baralho
    deck.clear = function () {
      // Remove todas as cartas do baralho
      return this.remove( this.cards );
    }

    /// Formata baralho
    deck.format = function () {
      // Ordena posição de cartas no baralho
      arrangeCards: {
        this.cards.sort( function ( a, b ) {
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

      // Define arranjos de cartas do baralho segundo seu tipo primitivo
      segmentCards: {
        // Identificadores
        var cards = this.cards;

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

      // Retorna baralho
      return this;
    }

    /// Valida conjunto de baralhos
    deck.validate = function ( config = {} ) {
      // Identificadores
      var mainDeck = this.type == 'main-deck' ? this : this.mainDeck,
          { cards, coins, sideDeck } = mainDeck,
          { commander, creatures, equipments, magics } = cards,
          { shortCircuit = false } = config,
          validation = {
            isValid: false, invalidData: {}, minDeckCards: undefined, maxDeckCards: undefined, maxCoinsSpent: undefined, maxSameCards: undefined,
            minCommandCards: undefined, maxCommandCards: undefined
          };

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( !sideDeck || ( sideDeck instanceof m.SideDeck && mainDeck.owner == sideDeck.owner ) );
        m.oAssert( commander && !sideDeck?.commander );
        m.oAssert( !creatures.some( creature => creature.content.stats.command ) );
      }

      // Validação de quantidade mínima de cartas no baralho, se desejada
      if( !config.skipMinDeckCards ) {
        // Valida quantidade mínima de cartas no baralho
        validation.minDeckCards = validateMinDeckCards.call( mainDeck );

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && !validation.minDeckCards ) return validation;
      }

      // Validação de quantidade máxima de cartas no baralho, se desejada
      if( !config.skipMaxDeckCards ) {
        // Valida quantidade máxima de cartas no baralho
        validation.maxDeckCards = validateMaxDeckCards.call( mainDeck );

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && !validation.maxDeckCards ) return validation;
      }

      // Validação de quantidade máxima de moedas gastas, se desejada
      if( !config.skipMaxCoinsSpent ) {
        // Valida quantidade máxima de moedas gastas
        validation.maxCoinsSpent = validateMaxCoinsSpent.call( mainDeck );

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && !validation.maxCoinsSpent ) return validation;
      }

      // Validação de quantidade máxima de cartas iguais, se desejada
      if( !config.skipMaxSameCards ) {
        // Valida quantidade máxima de cartas iguais
        validation.maxSameCards = validateMaxSameCards.call( mainDeck );

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && !validation.maxSameCards ) return validation;
      }

      // Validação de quantidade mínima e máxima de cartas comandadas, se desejada
      if( !config.skipMinCommandCards || !config.skipMaxCommandCards ) {
        // Valida comando de comandantes
        let commandValidation = validateCommand.call( mainDeck );

        // Para validação de quantidade mínima de cartas comandadas, se desejada
        if( !config.skipMinCommandCards ) {
          // Define como válida ou não quantidade mínima de cartas comandadas
          validation.minCommandCards = Object.keys( commandValidation.minCommandCards ).length ? false: true;

          // Se inválida, captura invalidações
          if( !validation.minCommandCards ) Object.assign( validation.invalidData, { minCommandCards: commandValidation.minCommandCards } );
        }

        // Para validação de quantidade máxima de cartas comandadas, se desejada
        if( !config.skipMaxCommandCards ) {
          // Define como válida ou não quantidade máxima de cartas comandadas
          validation.maxCommandCards = Object.keys( commandValidation.maxCommandCards ).length ? false: true;

          // Se inválida, captura invalidações
          if( !validation.maxCommandCards ) Object.assign( validation.invalidData, { maxCommandCards: commandValidation.maxCommandCards } );
        }

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && ( !config.skipMinCommandCards && !validation.minCommandCards || !config.skipMaxCommandCards && !validation.maxCommandCards ) )
          return validation;
      }

      // Caso nenhuma invalidação seja encontrada, indica que baralho está validado
      if( !Object.keys( validation ).some( key => validation[ key ] === false && key != 'isValid' ) ) validation.isValid = true;

      // Retorna objeto de validação
      return validation;

      // Funções

      /// Valida quantidade mínima de cartas
      function validateMinDeckCards() {
        // Identificadores
        var invalidData = {};

        // Valida quantidade de cartas no baralho principal, e, se inválida, salva diferença entre ela e quantidade mínima
        if( cards.length < m.MainDeck.minCards ) invalidData.mainDeck = m.MainDeck.minCards - cards.length;

        // Valida quantidade de cartas no baralho coadjuvante, e, se inválida, salva diferença entre ela e quantidade mínima
        if( sideDeck && sideDeck.cards.length < m.SideDeck.minCards ) invalidData.sideDeck = m.SideDeck.minCards - sideDeck.cards.length;

        // Caso haja invalidações, transfere-as ao objeto de validação
        if( Object.keys( invalidData ).length ) Object.assign( validation.invalidData, { minDeckCards: invalidData } );

        // Indica se validação foi bem-sucedida ou não
        return !validation.invalidData.minDeckCards;
      }

      /// Valida quantidade máxima de cartas
      function validateMaxDeckCards() {
        // Identificadores
        var invalidData = {};

        // Valida quantidade de cartas no baralho principal, e, se inválida, salva diferença entre ela e quantidade máxima
        if( cards.length > m.MainDeck.maxCards ) invalidData.mainDeck = cards.length - m.MainDeck.maxCards;

        // Valida quantidade de cartas no baralho coadjuvante, e, se inválida, salva diferença entre ela e quantidade máxima
        if( sideDeck && sideDeck.cards.length > m.SideDeck.maxCards ) invalidData.sideDeck = sideDeck.cards.length - m.SideDeck.maxCards;

        // Caso haja invalidações, transfere-as ao objeto de validação
        if( Object.keys( invalidData ).length ) Object.assign( validation.invalidData, { maxDeckCards: invalidData } );

        // Indica se validação foi bem-sucedida ou não
        return !validation.invalidData.maxDeckCards;
      }

      /// Valida quantidade máxima de moedas gastas
      function validateMaxCoinsSpent() {
        // Identificadores
        var invalidData = {};

        // Valida quantidade de moedas gastas no baralho principal, e, se inválida, salva diferença entre ela e quantidade máxima
        if( coins.spent > coins.max ) invalidData.mainDeck = coins.spent - coins.max;

        // Valida quantidade de moedas gastas no baralho coadjuvante, e, se inválida, salva diferença entre ela e quantidade máxima
        if( sideDeck && sideDeck.coins.spent > sideDeck.coins.max ) invalidData.sideDeck = sideDeck.coins.spent - sideDeck.coins.max;

        // Caso haja invalidações, transfere-as ao objeto de validação
        if( Object.keys( invalidData ).length ) Object.assign( validation.invalidData, { maxCoinsSpent: invalidData } );

        // Indica se validação foi bem-sucedida ou não
        return !validation.invalidData.maxCoinsSpent;
      }

      /// Valida quantidade máxima de cartas iguais
      function validateMaxSameCards() {
        // Identificadores
        var [ invalidData, cardsAmount ] = [ {}, {} ],
            cardsToValidate = cards.concat( sideDeck?.cards ?? [] );

        // Itera pelas cartas a serem validadas
        for( let card of cardsToValidate ) {
          // Identificadores
          let targetName = card.name;

          // Caso carta seja um equipamento com tamanho, trata nome alvo para que ele não o discrimine
          if( card instanceof m.Equipment && card.content.typeset.size )
            targetName = targetName.replace( new RegExp( '(?<=^|-)' + card.content.typeset.size + '-' ), '' );

          // Define dados de carta atual, caso isso ainda não tenha sido feito
          cardsAmount[ targetName ] ??= {
            amount: 0, max: card.content.typeset.availability
          };

          // Incrementa quantidade da carta alvo no baralho, e, caso ela tenha ultrapassado seu máximo permitido, salva quantidade excedente
          if( ++cardsAmount[ targetName ].amount > cardsAmount[ targetName ].max )
            invalidData[ targetName ] = cardsAmount[ targetName ].amount - cardsAmount[ targetName ].max;
        }

        // Caso haja invalidações, transfere-as ao objeto de validação
        if( Object.keys( invalidData ).length ) Object.assign( validation.invalidData, { maxSameCards: invalidData } );

        // Indica se validação foi bem-sucedida ou não
        return !validation.invalidData.maxSameCards;
      }

      /// Valida comando de comandantes
      function validateCommand() {
        // Identificadores
        var invalidData = { minCommandCards: {}, maxCommandCards: {} },
            commandScopes = commander.content.stats.command.scopes;

        // Itera por superescopos
        for( let superScope in commandScopes ) {
          // Identificadores
          let primitiveType = cards[ superScope + 's' ];

          // Validação de quantidade de tipos primitivos

          /// Mínima
          if( primitiveType.length < commandScopes[ superScope ].total.min )
            invalidData.minCommandCards[ superScope ] = commandScopes[ superScope ].total.min - primitiveType.length;

          /// Máxima
          if( primitiveType.length > commandScopes[ superScope ].total.max )
            invalidData.maxCommandCards[ superScope ] = primitiveType.length - commandScopes[ superScope ].total.max;

          // Validação de restrições especiais

          /// Filtra superescopos sem restrições especiais
          if( !commandScopes[ superScope ].total.constraint ) continue;

          /// Verifica se existem cartas no conjunto de baralhos que não atendem às restrições especiais
          if( !commandScopes[ superScope ].total.constraint.check( ...( cards[ superScope + 's' ].concat( sideDeck?.cards[ superScope + 's' ] ?? [] ) ) ) ) {
            // Inicia objeto de invalidação alvo, se aplicável
            invalidData.maxCommandCards.constraints ??= [];

            // Salva invalidação de uma restrição especial de superescopo alvo
            invalidData.maxCommandCards.constraints.push( superScope );
          }
        }

        // Validação dos escopos de criaturas
        for( let scope of [ [ 'race' ], [ 'role', 'type' ], [ 'experience', 'level' ] ] ) validateScopes( scope, 'creature' );

        // Validação dos escopos de equipamentos
        validateScopes( [ 'grade' ], 'equipment' );

        // Retorna objeto de validação
        return invalidData;

        // Valida escopos
        function validateScopes( keys, superScope ) {
          // Identificadores
          var linkedKeys = keys.reduce( ( accumulator, current ) => accumulator += current[0].toUpperCase() + current.slice( 1 ) ),
              targetScope = commandScopes[ superScope ][ linkedKeys ],
              scopeCards = cards[ superScope + 's' ],
              sideDeckScopeCards = sideDeck?.cards[ superScope + 's' ],
              cardValues = scopeCards.map(
                card => keys.reduce( ( accumulator, current ) => accumulator[ current ], card.content.typeset )
              ),
              sideDeckCardValues = sideDeckScopeCards?.map(
                card => keys.reduce( ( accumulator, current ) => accumulator[ current ], card.content.typeset )
              );

          // Itera por chaves do escopo alvo
          for( let value in targetScope ) {
            // Identificadores
            let scopeStats = targetScope[ value ],
                cardsFromValue = scopeCards.filter( ( card, index ) => cardValues[ index ] == value ),
                sideDeckCardsFromValue = sideDeckScopeCards?.filter( ( card, index ) => sideDeckCardValues[ index ] == value );

            // Validação da quantidade mínima de cartas com o valor alvo no baralho
            if( cardsFromValue.length < scopeStats.min ) {
              // Inicia objeto de invalidação alvo, se aplicável
              invalidData.minCommandCards[ linkedKeys ] ??= {};

              // Salva no objeto de invalidação diferença entre a quantidade mínima de cartas com o valor alvo e a no baralho
              invalidData.minCommandCards[ linkedKeys ][ value ] = scopeStats.min - cardsFromValue.length;
            }

            // Validação da quantidade máxima de cartas com o valor alvo no baralho
            if( cardsFromValue.length > scopeStats.max ) {
              // Inicia objeto de invalidação alvo, se aplicável
              invalidData.maxCommandCards[ linkedKeys ] ??= {};

              // Salva no objeto de invalidação diferença entre a quantidade máxima de cartas com o valor alvo e a no baralho
              invalidData.maxCommandCards[ linkedKeys ][ value ] = cardsFromValue.length - scopeStats.max;
            }

            // Se aplicável, validação de valores permitidos no baralho coadjuvante
            if( scopeStats.max == 0 && sideDeckCardsFromValue?.length ) {
              // Inicia objeto de invalidação alvo, se aplicável
              invalidData.maxCommandCards[ linkedKeys ] ??= {};

              // Salva no objeto de invalidação diferença entre a quantidade máxima de cartas com o valor alvo e a no conjunto de baralhos
              invalidData.maxCommandCards[ linkedKeys ][ value ] =
                ( invalidData.maxCommandCards[ linkedKeys ][ value ] ?? 0 ) + sideDeckCardsFromValue.length
            }
          }
        }
      }
    }

    /// Ajusta moedas do baralho e de suas cartas
    deck.adjustDeckCoins = function ( eventData = {} ) {
      // Identificadores
      var deckHasDwarf = this.cards.beings.some( card => card.content.typeset.race == 'dwarf' ),
          deckHasElfChanneler = this.cards.beings.some( card => card.content.typeset.race == 'elf' && card.content.stats.combativeness.channeling ),
          { eventType, cards } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( [ 'add', 'remove' ].includes( eventType ) );
        m.oAssert( cards?.length );
        m.oAssert( cards.every( card => card instanceof m.Card ) );
      }

      // Para caso anões estejam entre as cartas alteradas, ou tenha sido adicionado equipamentos ao baralho e este tenha anões
      if( ( deckHasDwarf && eventType == 'add' && cards.some( card => card instanceof m.Equipment ) ) || cards.some( card => card instanceof m.Dwarf ) ) {
        // Identificadores
        let dwarvesAmount = this.cards.beings.filter( being => being.content.typeset.race == 'dwarf' ).length,
            coinsToReduce = Math.min( dwarvesAmount * 10, 60 );

        // Ajusta valor atual de equipamentos segundo quantidade de anões atualmente no baralho, até valor mínimo de 5
        for( let equipment of this.cards.equipments ) equipment.coins.current = Math.max( equipment.coins.base - coinsToReduce, 5 );
      }

      // Para caso elfos estejam entre as cartas alteradas, ou tenha sido adicionado magias ao baralho e este tenha elfos
      if( ( deckHasElfChanneler && eventType == 'add' && cards.some( card => card instanceof m.Magic ) ) || cards.some( card => card instanceof m.Elf ) ) {
        // Identificadores
        let elfChannelers = this.cards.beings.filter( being => being.content.typeset.race == 'elf' && being.content.stats.combativeness.channeling ),
            coinsToReduce = {};

        // Define moedas a serem reduzidas por senda
        for( let path of [ 'metoth', 'enoth', 'powth', 'voth', 'faoth' ] )
          coinsToReduce[ path ] = Math.min(
            elfChannelers.reduce( ( accumulator, current ) => accumulator += current.content.stats.combativeness.channeling.paths[ path ].skill, 0 ) * 5, 60
          );

        // Ajusta valor atual de magias segundo quantidade de elfos atualmente no baralho com nível na senda da magia, até valor mínimo de 5
        for( let magic of this.cards.magics )
          magic.coins.current = Math.max( magic.coins.base - coinsToReduce[ magic.content.typeset.path ], 5 );
      }

      // Ajusta valor de moedas gastas no baralho
      this.coins.spent = this.cards.reduce( ( accumulator, current ) => accumulator += current.coins.current, 0 );

      // Caso evento seja de remoção, restaura valor das cartas removidas para o seu original
      if( eventType == 'remove' )
        for( let card of cards ) card.coins.current = card.coins.base;

      // Retorna moedas gastas no baralho
      return this.coins.spent;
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

/// Propriedades do protótipo
Deck.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: Deck }
} );
