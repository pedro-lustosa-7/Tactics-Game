// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionEquip = function ( config = {} ) {
  // Iniciação de propriedades
  ActionEquip.init( this );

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
  ActionEquip.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionEquip );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-equip';

    /// Palcos do fluxo
    action.targetStages = [ m.AllocationStep, m.RedeploymentPeriod ];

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
        barText: 'Escolhe o equipamento alvo, com um duplo clique.',
        cancelAction: this.finish.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = yield;

      // Desenvolve jogada da ação, quando aplicável
      this.developMove();

      // Encerra execução da ação
      return this.finish();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var [ triggerDeck, targetDeck ] = [ this.trigger.deck, target.deck ],
          [ triggerOwner, targetOwner ] = [ triggerDeck?.owner, targetDeck?.owner ];

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card ? false : m.noticeBar.show( 'O alvo precisa ser uma carta.', 'warning', 'lowered' );

      // Validação do jogador
      if( triggerOwner != targetOwner )
        return m.noticeBar.show( 'O alvo precisa ser uma carta tua.', 'warning', 'lowered' );

      // Validação do tipo primitivo
      if( !( target instanceof m.Equipment ) )
        return m.noticeBar.show( 'O alvo precisa ser um equipamento.', 'warning', 'lowered' );

      // Validação do tipo de vinculamento
      if( target.isEmbedded )
        return m.noticeBar.show( 'O alvo precisa ser um equipamento externo.', 'warning', 'lowered' );

      // Validação da atividade
      if( target.activity != 'suspended' )
        return m.noticeBar.show( 'O alvo precisa estar suspenso.', 'warning', 'lowered' );

      // Tenta equipar alvo a acionante, e, havendo sucesso, prossegue com execução da ação
      if( target.activate( this.trigger ) ) return this.currentExecution.next( target );
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de cometimento
    commitment.type = 'proactive';

    /// Subtipo de cometimento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionEquip.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-equip' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || eventCategory == 'card-activity' );
    }

    // Para caso carta esteja ativa
    if( card.activity == 'active' ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionEquip( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionEquip.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionEquip }
} );
