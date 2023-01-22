// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const MainDeck = function ( config = {} ) {
  // Iniciação de propriedades
  MainDeck.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.name || config.displayName );
    m.oAssert( !config.displayName || typeof config.displayName == 'string' );
    m.oAssert( [ m.GameUser, m.GamePlayer ].some( constructor => config.owner instanceof constructor ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Atribuição do nome de exibição, se existente
  if( config.displayName ) this.displayName = config.displayName.trim();

  /// Atribuição do dono
  this.owner = config.owner;

  /// Caso dono seja um jogador, define este baralho como o seu do jogo
  if( this.owner instanceof m.GamePlayer ) this.owner.gameDeck = this;

  /// Atribuição das datas de criação e modificação
  this.modifiedDate = this.createdDate = new Date().toISOString();

  // Superconstrutor
  m.Deck.call( this, config );

  // Eventos

  /// Para ajustar quantidade máxima de humanos aceitos pelo comandante deste baralho, quando existente
  m.events.deckChangeEnd.any.add( this, ( eventData ) => this.cards.commander ? m.Human.triggerRacialMix( this.cards.commander, eventData ) : null );

  /// Para redefinir quantidade máxima de humanos aceitos pelo comandante deste baralho quando ele estiver para ser removido do baralho
  m.events.deckChangeStart.remove.add( this, (eventData) => this.cards.commander ? m.Human.triggerRacialMix( this.cards.commander, eventData ) : null );
}

/// Propriedades do construtor
defineProperties: {
  // Quantidade mínima de cartas permitidas
  MainDeck.minCards = 15;

  // Quantidade máxima de cartas permitidas
  MainDeck.maxCards = 30;

  // Iniciação de propriedades
  MainDeck.init = function ( deck ) {
    // Chama 'init' ascendente
    m.Deck.init( deck );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( deck instanceof MainDeck );

    // Atribuição de propriedades iniciais

    /// Tipo
    deck.type = 'main-deck';

    /// Nome de exibição
    deck.displayName = '';

    /// Data de criação
    deck.createdDate = '';

    /// Data de modificação
    deck.modifiedDate = '';

    /// Registro de partidas
    deck.matches = {};

    /// Baralho coadjuvante vinculado a este baralho
    deck.sideDeck = null;

    /// Atualiza colocação de carta alvo em listas de atividade do baralho
    deck.updateActivityLists = function ( eventData ) {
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

    /// Atualiza colocação de carta alvo em lista de uso do baralho
    deck.updateUseList = function ( eventData ) {
      // Identificadores
      var { eventTarget, useTarget } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( useTarget instanceof m.Card );

      // Apenas executa função caso alvo do uso seja igual ao alvo do evento
      if( eventTarget != useTarget ) return;

      // Para caso carta atualmente esteja em uso
      if( useTarget.isInUse ) {
        // Adiciona carta à lista de cartas em uso, caso ela ainda não esteja lá
        if( !this.cards.inUse.includes( useTarget ) ) this.cards.inUse.push( useTarget );
      }

      // Do contrário, remove carta da lista de cartas em uso, caso ela esteja lá
      else if( this.cards.inUse.includes( useTarget ) ) this.cards.inUse.splice( this.cards.inUse.indexOf( useTarget ), 1 );
    }

    // Atribuição de propriedades de 'cards'
    let cards = deck.cards;

    /// Cartas em uso
    cards.inUse = [];

    /// Cartas ativas
    cards.active = [];

    /// Cartas suspensas
    cards.suspended = [];

    /// Cartas afastadas
    cards.withdrawn = [];

    /// Cartas findadas
    cards.ended = [];

    // Atribuição de propriedades de 'matches'
    let matches = deck.matches;

    // Total
    matches.total = 0;

    // Vitórias
    matches.wins = 0;

    // Empates
    matches.draws = 0;

    // Derrotas
    matches.losses = 0;

    // Incompletudes
    matches.unfinished = 0;
  }
}

/// Propriedades do protótipo
MainDeck.prototype = Object.create( m.Deck.prototype, {
  // Construtor
  constructor: { value: MainDeck }
} );
