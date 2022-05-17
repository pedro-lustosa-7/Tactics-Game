// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionDeploy = function ( config = {} ) {
  // Iniciação de propriedades
  ActionDeploy.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Being );
    m.oAssert( trigger.activity != 'active' );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionDeploy.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionDeploy );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-deploy';

    /// Identifica nome da superação
    action.superActionName = 'activate';

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { trigger } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe a casa alvo, com um duplo clique.',
        cancelAction: this.finish.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = yield;

      // Ativa acionante em casa alvo
      trigger.activate( target.name );

      // Desenvolve jogada da ação, quando aplicável
      this.developMove();

      // Encerra execução da ação
      return this.finish();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var triggerDeck = this.trigger.deck,
          triggerOwner = triggerDeck?.owner;

      // Validação do componente
      if( target instanceof m.Card || target.card instanceof m.Card )
        return m.noticeBar.show( 'O alvo precisa ser uma casa do campo desocupada.', 'warning', 'lowered' );

      // Validação do jogador
      if( triggerOwner != target.owner )
        return m.noticeBar.show( 'O alvo precisa ser uma casa de tua grade.', 'warning', 'lowered' );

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
ActionDeploy.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionDeploy }
} );
