// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionSummon = function ( config = {} ) {
  // Iniciação de propriedades
  ActionSummon.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Being );
    m.oAssert( trigger.activity == 'active' );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionSummon.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionSummon );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-summon';

    /// Palcos do fluxo
    action.targetStages = [ m.DeploymentStep, m.RedeploymentPeriod ];

    /// Iteratividade
    action.iterativity = 'single';

    /// Executa operação da ação
    action.execute = function * ( token ) {
      // Identificadores
      var { trigger } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe a casa para a convocação, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = yield;

      // Ativa convocação em casa alvo
      trigger.summon( token, target.name );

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

  // Controla disponibilidade de ação para a carta alvo
  ActionSummon.controlAvailability = function ( eventData = {} ) {
    // Não executa função caso seu construtor esteja no arranjo de ações cometidas da carta alvo
    if( eventData.eventTarget.actions.singleCommitments.includes( ActionSummon ) ) return;

    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-summon' ),
        isVothe = Boolean( card.content.stats?.combativeness?.channeling?.paths.voth.skill ),
        isUsingAnvil = Object.values( card.attachments ).flat().some( attachment => attachment.isInUse && attachment instanceof m.ImplementAnvilOfSouls );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || [ 'card-activity', 'card-use' ].includes( eventCategory ) );
    }

    // Para caso carta esteja ativa e seja um vothe ou esteja com a carta "Bigorna da Criação" em uso
    if( card.activity == 'active' && ( isVothe || isUsingAnvil ) ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionSummon( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionSummon.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionSummon }
} );
