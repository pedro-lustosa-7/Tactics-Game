// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionSwap = function ( config = {} ) {
  // Iniciação de propriedades
  ActionSwap.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Card );
    m.oAssert( trigger.deck instanceof m.MainDeck );
    m.oAssert( !trigger.content.stats.command );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionSwap.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionSwap );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-swap';

    /// Palcos do fluxo
    action.targetStages = [ m.ArrangementStep ];

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var mainDeckCard = this.trigger;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe a carta alvo, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Redispõe cartas em seus ambientes
      for( let method of [ 'clear', 'arrange' ] ) m.GameMatch.current.decks[ method ]( [ this.trigger.deck.owner.parity ] );

      // Comete ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var [ triggerDeck, targetDeck ] = [ this.trigger.deck, target.deck ?? target.summoner?.deck ],
          [ triggerOwner, targetOwner ] = [ triggerDeck?.owner, targetDeck?.owner ];

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card ? null : m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser uma carta.', 'warning', 'lowered' ) :
          false;

      // Validação do jogador
      if( triggerOwner != targetOwner )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser uma carta tua.', 'warning', 'lowered' ) :
          false;

      // Validação do baralho
      if( triggerDeck.sideDeck != targetDeck )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser uma carta de teu baralho coadjuvante.', 'warning', 'lowered' ) :
          false;

      // Validação de comandante
      if( target.content.stats?.command )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo não deve ser um comandante.', 'warning', 'lowered' ) :
          false;

      // Alheia acionante
      this.trigger.unlink();

      // Valida baralhos, e captura objeto de validação
      let validation = triggerDeck.swap( { old: [ this.trigger ], new: [ target ] } ).shift(),
          { invalidData } = validation;

      // Para caso conjunto de baralhos esteja inválido
      if( !validation.isValid ) {
        // Suspende acionante
        this.trigger.inactivate( 'suspended' );

        // Para caso preço de um baralho esteja inválido
        if( validation.maxCoinsSpent === false ) {
          // Identificadores
          let noticeText = 'Essa troca está acima do limite de moedas ',
              invalidKeys = Object.keys( invalidData.maxCoinsSpent );

          // Itera por entradas inválidas
          for( let key of invalidKeys ) {
            // Identificadores
            let deckType = key;

            // Ajusta texto de validação
            noticeText += `do ${ m.languages.keywords.getDeck( deckType ).toLowerCase() } e `;
          }

          // Remove conjunção final
          noticeText = noticeText.replace( / e $/, '.' );

          // Notifica usuário sobre invalidação do preço, quando aplicável
          return m.app.isVerbose ?
            m.noticeBar.show( noticeText, 'warning', 'lowered' ) :
            false;
        }

        // Itera por validações de comando
        for( let validationType of [ 'minCommandCards', 'maxCommandCards' ] ) {
          // Filtra tipos de validação não inválidos
          if( validation[ validationType ] !== false ) continue;

          // Notifica usuário sobre invalidação do comando, quando aplicável
          return m.app.isVerbose ?
            m.noticeBar.show( 'Essa troca tornaria o comando do baralho principal inválido.', 'warning', 'lowered' ) :
            false;
        }

        // Notificação de invalidação genérica, quando aplicável
        return m.app.isVerbose ?
          m.noticeBar.show( 'Essa troca tornaria o conjunto de baralhos inválido.', 'warning', 'lowered' ) :
          false;
      }

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de cometimento
    commitment.type = 'proactive';

    /// Subtipo de cometimento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionSwap.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-swap' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Card );
      m.oAssert( !card.isToken );
      m.oAssert( !card.content.stats.command );
      m.oAssert( !eventCategory || eventCategory == 'deck-change' );
    }

    // Para caso carta esteja no baralho principal
    if( card.deck instanceof m.MainDeck ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionSwap( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionSwap.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionSwap }
} );
