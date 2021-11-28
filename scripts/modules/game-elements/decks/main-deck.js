// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const MainDeck = function ( config = {} ) {
  // Iniciação de propriedades
  MainDeck.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ m.GameUser, m.Player ].some( constructor => config.owner instanceof constructor ) );

  // Superconstrutor
  m.Deck.call( this, config );

  // Configurações pós-superconstrutor

  /// Atribuição do dono do baralho
  this.owner = config.owner;

  /// Caso dono seja um jogador, define este baralho como o seu do jogo
  if( this.owner instanceof m.Player ) this.owner.gameDeck = this;
}

/// Propriedades do construtor
defineProperties: {
  // Quantidade mínima de cartas permitidas
  MainDeck.minCards = 15;

  // Quantidade máxima de cartas permitidas
  MainDeck.maxCards = 30;

  // Classificação monetária
  MainDeck.coinRating = {
    low: 2250, medium: 3000, high: 3750
  };

  // Iniciação de propriedades
  MainDeck.init = function ( deck ) {
    // Chama 'init' ascendente
    m.Deck.init( deck );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( deck instanceof MainDeck );

    // Atribuição de propriedades iniciais

    /// Tipo
    deck.type = 'main-deck';

    /// Baralho coadjuvante vinculado a este baralho
    deck.sideDeck = null;

    /// Valida baralho principal, ou seu conjunto de baralhos
    deck.validate = function ( config = {} ) {
      // Identificadores
      var { cards, sideDeck } = this,
          { commander, creatures, equipments, magics } = cards,
          { shortCircuit = false } = config,
          validation = {
            isValid: false, minDeckCards: undefined, maxDeckCards: undefined, maxSameCards: undefined, minCommandCards: undefined, maxCommandCards: undefined,
            maxCoinsSpent: undefined
          };

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( !sideDeck || ( sideDeck instanceof m.SideDeck && this.owner == sideDeck.owner ) );
        m.oAssert( commander && !sideDeck?.commander );
        m.oAssert( !creatures.find( creature => creature.content.stats.command ) );
      }

      // Validação de quantidade mínima de cartas no baralho, se desejada
      if( !config.skipMinDeckCards ) {
        // Valida quantidade mínima de cartas no baralho
        validation.minDeckCards = validateMinDeckCards.call( this );

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && !validation.minDeckCards ) return validation;
      }

      // Validação de quantidade máxima de cartas no baralho, se desejada
      if( !config.skipMaxDeckCards ) {
        // Valida quantidade máxima de cartas no baralho
        validation.maxDeckCards = validateMaxDeckCards.call( this );

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && !validation.maxDeckCards ) return validation;
      }

      // Validação de quantidade máxima de moedas gastas, se desejada
      if( !config.skipMaxCoinsSpent ) {
        // Valida quantidade máxima de moedas gastas
        validation.maxCoinsSpent = validateMaxCoinsSpent.call( this );

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && !validation.maxCoinsSpent ) return validation;
      }

      // Validação de quantidade máxima de cartas iguais, se desejada
      if( !config.skipMaxSameCards ) {
        // Valida quantidade máxima de cartas iguais
        validation.maxSameCards = validateMaxSameCards.call( this );

        // Para uma validação de curto-circuito, retorna objeto de validação se baralho estiver inválido
        if( shortCircuit && !validation.maxSameCards ) return validation;
      }

      // Validação de quantidade mínima e máxima de cartas comandadas, se desejada
      if( !config.skipMinCommandCards || !config.skipMaxCommandCards ) {
        // Valida comando de comandantes
        let commandValidation = validateCommand.call( this );

        // Captura validação sobre quantidade mínima de cartas comandadas, se desejada
        if( !config.skipMinCommandCards ) validation.minCommandCards = commandValidation.minCards;

        // Captura validação sobre quantidade máxima de cartas comandadas, se desejada
        if( !config.skipMaxCommandCards ) validation.maxCommandCards = commandValidation.maxCards;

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
        return cards.length >= MainDeck.minCards && ( !sideDeck || sideDeck.cards.length >= m.SideDeck.minCards );
      }

      /// Valida quantidade máxima de cartas
      function validateMaxDeckCards() {
        return cards.length <= MainDeck.maxCards && ( !sideDeck || sideDeck.cards.length <= m.SideDeck.maxCards );
      }

      /// Valida quantidade máxima de moedas gastas
      function validateMaxCoinsSpent() {
        return this.coins.spent <= this.coins.max && ( !sideDeck || sideDeck.coins.spent <= sideDeck.coins.max );
      }

      /// Valida quantidade máxima de cartas iguais
      function validateMaxSameCards() {
        // Identificadores
        var cardsAmount = {},
            cardsToValidate = sideDeck ? cards.concat( sideDeck.cards ) : cards;

        // Itera pelas cartas a serem validadas
        for( let card of cardsToValidate ) {
          // Define dados de carta atual, caso isso ainda não tenha sido feito
          cardsAmount[ card.name ] ??= {
            amount: 0, max: m.Card.getRarityModifier( card )
          };

          // Incrementa quantidade da carta alvo no baralho, e, caso ela tenha ultrapassado seu máximo permitido, invalida baralho
          if( ++cardsAmount[ card.name ].amount > cardsAmount[ card.name ].max ) return false;
        }

        // Sinaliza que validação foi concluída com sucesso
        return true;
      }

      /// Valida comando de comandantes
      function validateCommand() {
        // Identificadores
        var commandScopes = commander.content.stats.command.scopes,
            validation = {
              minCards: undefined, maxCards: undefined
            };

        // Validação de tipos primitivos
        for( let key of [ 'creature', 'equipment', 'magic' ] ) {
          // Identificadores
          let primitiveType = cards[ key + 's' ];

          // Validação da quantidade mínima do valor alvo no baralho
          if( primitiveType.length < commandScopes[ key ].min ) validation.minCards = false;

          // Validação da quantidade máxima do valor alvo no baralho
          if( primitiveType.length > commandScopes[ key ].max ) validation.maxCards = false;
        }

        // Validação de raça
        validateScope( 'race' );

        // Validação de atuação e experiência
        for( let superKey of [ 'role', 'experience' ] )
          for( let subKey in commandScopes[ superKey ] ) validateScope( superKey, subKey );

        // Define como válidos parâmetros que até então não foram invalidados
        for( let key in validation ) validation[ key ] ??= true;

        // Retorna objeto de validação
        return validation;

        // Valida escopo de comando
        function validateScope( ...keys ) {
          // Identificadores
          var targetScope = keys.reduce( ( accumulator, current ) => accumulator[ current ], commandScopes ),
              creatureValues = creatures.map(
                creature => keys.reduce( ( accumulator, current ) => accumulator[ current ], creature.content.typeset )
              ),
              sideDeckCreatureValues = sideDeck?.cards.creatures.map(
                creature => keys.reduce( ( accumulator, current ) => accumulator[ current ], creature.content.typeset )
              );

          // Itera por chaves do escopo alvo
          for( let value in targetScope ) {
            // Identificadores
            let scopeAmount = targetScope[ value ],
                creaturesFromValue = creatureValues.filter( creatureValue => creatureValue == value ),
                sideDeckCreaturesFromValue = sideDeckCreatureValues?.filter( creatureValue => creatureValue == value );

            // Validação da quantidade mínima do valor alvo no baralho
            if( creaturesFromValue.length < scopeAmount.min ) validation.minCards = false;

            // Validação da quantidade máxima do valor alvo no baralho
            if( creaturesFromValue.length > scopeAmount.max ) validation.maxCards = false;

            // Se aplicável, validação de valores permitidos no baralho coadjuvante
            if( scopeAmount.max == 0 && sideDeckCreaturesFromValue?.length ) validation.maxCards = false;
          }
        }
      }
    }

    /// Atualiza colocação de carta alvo em listas de atividade do baralho
    deck.updateActivityList = function ( eventData ) {
      // Identificadores
      var { eventTarget, formerActivity } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventTarget instanceof m.Card );
        m.oAssert( formerActivity == 'unlinked' || this.cards[ formerActivity ].includes( eventTarget ) );
      }

      // Remove carta da lista de cartas sob sua atividade atual
      this.cards[ formerActivity ]?.splice( this.cards[ formerActivity ].indexOf( eventTarget ), 1 );

      // Adiciona carta à lista de cartas de sua nova atividade
      this.cards[ eventTarget.activity ]?.push( eventTarget );
    }

    // Atribuição de propriedades de 'coins'
    let coins = deck.coins;

    /// Quantidade original de moedas
    coins.base = MainDeck.coinRating.medium;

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

/// Propriedades do protótipo
MainDeck.prototype = Object.create( m.Deck.prototype, {
  // Construtor
  constructor: { value: MainDeck }
} );
