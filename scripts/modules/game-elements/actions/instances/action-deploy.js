// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionDeploy = function ( config = {} ) {
  // Iniciação de propriedades
  ActionDeploy.init( this );

  // Identificadores
  var { trigger } = config,
      matchFlow = m.GameMatch.current?.flow;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Being );
    m.oAssert( !trigger.isToken );
    m.oAssert( !( matchFlow?.period instanceof m.CombatPeriod ) || trigger instanceof m.Goblin );
    m.oAssert( trigger.activity == 'suspended' );
  }

  // Configurações pré-superconstrutor

  /// Em períodos do combate, ajusta subtipo de cometimento para livre
  if( matchFlow?.period instanceof m.CombatPeriod ) this.commitment.subtype = 'free';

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

    /// Palcos do fluxo
    action.targetStages = [ m.DeploymentStep, m.CombatPeriod, m.RedeploymentPeriod ];

    /// Identifica nome da superação
    action.superActionName = 'action-activate';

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
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Ativa acionante em casa alvo
      trigger.activate( target.name );

      // Comete ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var triggerDeck = this.trigger.deck,
          triggerOwner = triggerDeck?.owner;

      // Validação do componente
      if( target instanceof m.Card || target.card instanceof m.Card )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser uma casa do campo desocupada.', 'warning', 'lowered' ) :
          false;

      // Validação do jogador
      if( triggerOwner != target.owner )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser uma casa de tua grade.', 'warning', 'lowered' ) :
          false;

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
  ActionDeploy.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-deploy' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( !card.isToken );
      m.oAssert( !( m.GameMatch.current?.flow.period instanceof m.CombatPeriod ) || card instanceof m.Goblin );
      m.oAssert( !eventCategory || eventCategory == 'card-activity' );
    }

    // Para caso carta esteja suspensa
    if( card.activity == 'suspended' ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionDeploy( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionDeploy.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionDeploy }
} );
