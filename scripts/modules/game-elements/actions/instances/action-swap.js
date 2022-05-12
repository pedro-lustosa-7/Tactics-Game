// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionSwap = function ( config = {} ) {
  // Iniciação de propriedades
  ActionSwap.init( this );

  // Superconstrutor
  m.GameAction.call( this );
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

    /// Execução atual da ação
    action.currentExecution = null;

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var mainDeckCard = this.trigger;

      // Adiciona esta ação como uma das atuais
      m.GameAction.currents.unshift( this );

      // Interrompe execução da função para seleção de seu alvo
      let target = yield;

      // Indica que execução atual da ação foi concluída
      this.currentExecution = null;
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var [ triggerDeck, targetDeck ] = [ this.trigger.deck, target.deck ],
          [ triggerOwner, targetOwner ] = [ triggerDeck?.owner, targetDeck?.owner ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( triggerDeck instanceof m.MainDeck );
        m.oAssert( triggerOwner instanceof m.Player );
      }

      // Validação do jogador
      if( triggerOwner != targetOwner )
        return m.noticeBar.show( 'O alvo precisa ser uma carta de baralho tua.', 'warning' );

      // Validação do baralho
      if( triggerDeck.sideDeck == targetDeck )
        return m.noticeBar.show( 'O alvo precisa ser uma carta de teu baralho coadjuvante.', 'warning' );

      // Valida baralhos, e captura objeto de validação
      let validation = triggerDeck.swap( { old: [ this.trigger ], new: [ target ] } ).shift(),
          { invalidData } = validation;

      // Para caso conjunto de baralhos esteja inválido
      if( !validation.isValid ) {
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

          // Remoção da conjunção final
          noticeText = noticeText.replace( / e $/, '.' );

          // Notifica usuário sobre invalidação do preço
          return m.noticeBar.show( noticeText, 'warning' );
        }

        // Itera por validações de comando
        for( let validationType of [ 'minCommandCards', 'maxCommandCards' ] ) {
          // Filtra tipos de validação não inválidos
          if( validation[ validationType ] !== false ) continue;

          // Notifica usuário sobre invalidação do comando
          return m.noticeBar.show( 'Essa troca tornaria o comando do baralho principal inválido.', 'warning' );
        }

        // Notificação de invalidação genérica
        return m.noticeBar.show( 'Essa troca tornaria o conjunto de baralhos inválido.', 'warning' );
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
}

/// Propriedades do protótipo
ActionSwap.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionSwap }
} );
