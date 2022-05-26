// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionTransfer = function ( config = {} ) {
  // Iniciação de propriedades
  ActionTransfer.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Humanoid );
    m.oAssert( !trigger.isToken );
    m.oAssert( trigger.activity == 'active' );
    m.oAssert( trigger.attachments.external.some( attachment => attachment instanceof m.Equipment ) );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionTransfer.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionTransfer );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-transfer';

    /// Palcos do fluxo
    action.targetStages = [ m.RedeploymentPeriod ];

    /// Identifica nome da superação
    action.superActionName = 'action-move';

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { trigger } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      let equipmentBar = new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe o equipamento alvo, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu equipamento
      let target = this.target = yield;

      // Remove barra sobre escolha do equipamento
      equipmentBar.remove();

      // Monta barra sobre notificação de seleção de novo vinculante do equipamento
      let attacherBar = new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe o novo dono do equipamento alvo, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu novo vinculante
      yield;

      // Comete ação
      return this.commit();
    }

    /// Valida alvos da ação
    action.validateTarget = function ( target ) {
      // Delega validação em função do alvo a ser definido
      return !this.target ? this.validateEquipment( target ) : this.validateAttacher( target );
    }

    /// Valida equipamento da ação
    action.validateEquipment = function ( target ) {
      // Identificadores
      var [ triggerDeck, targetDeck ] = [ this.trigger.deck, target.deck ?? target.summoner?.deck ],
          [ triggerOwner, targetOwner ] = [ triggerDeck?.owner, targetDeck?.owner ];

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card ? false : m.noticeBar.show( 'O alvo deve ser uma carta.', 'warning', 'lowered' );

      // Validação do jogador
      if( triggerOwner != targetOwner )
        return m.noticeBar.show( 'O alvo deve ser uma carta tua.', 'warning', 'lowered' );

      // Validação do tipo primitivo
      if( !( target instanceof m.Equipment ) )
        return m.noticeBar.show( 'O alvo deve ser um equipamento.', 'warning', 'lowered' );

      // Validação do tipo de vinculamento
      if( target.isEmbedded )
        return m.noticeBar.show( 'O alvo deve ser um equipamento externo.', 'warning', 'lowered' );

      // Validação da atividade
      if( target.activity != 'active' )
        return m.noticeBar.show( 'O alvo deve estar ativo.', 'warning', 'lowered' );

      // Validação do dono
      if( !this.trigger.attachments.external.includes( target ) )
        return m.noticeBar.show( 'O alvo deve ser um pertence de acionante.', 'warning', 'lowered' );

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Valida vinculante da ação
    action.validateAttacher = function ( target ) {
      // Identificadores
      var [ triggerDeck, targetDeck ] = [ this.trigger.deck, target.deck ?? target.summoner?.deck ],
          [ triggerOwner, targetOwner ] = [ triggerDeck?.owner, targetDeck?.owner ];

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card ? false : m.noticeBar.show( 'O alvo deve ser uma carta.', 'warning', 'lowered' );

      // Validação do jogador
      if( triggerOwner != targetOwner )
        return m.noticeBar.show( 'O alvo deve ser uma carta tua.', 'warning', 'lowered' );

      // Validação do tipo primitivo
      if( !( target instanceof m.Humanoid ) )
        return m.noticeBar.show( 'O alvo deve ser um humanoide.', 'warning', 'lowered' );

      // Validação da atividade
      if( target.activity != 'active' )
        return m.noticeBar.show( 'O alvo deve estar ativo.', 'warning', 'lowered' );

      // Validação da localização
      if( !this.trigger.slot.environment.grids[ triggerOwner.parity ].cards.includes( target ) )
        return m.noticeBar.show( 'O alvo deve estar em tua grade do campo.', 'warning', 'lowered' );

      // Validação da distinção de alvo
      if( this.trigger == target )
        return m.noticeBar.show( 'O alvo não deve ser o acionante.', 'warning', 'lowered' );

      // Tenta equipar alvo a novo vinculante, e, havendo sucesso, prossegue com execução da ação
      if( this.target.activate( target ) ) return this.currentExecution.next( target );
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de cometimento
    commitment.type = 'proactive';

    /// Subtipo de cometimento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionTransfer.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-transfer' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Humanoid );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || eventCategory == 'attachability-change' );
    }

    // Para caso carta tenha ao menos 1 equipamento externo lhe vinculado
    if( card.attachments.external.some( attachment => attachment instanceof m.Equipment ) ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionTransfer( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionTransfer.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionTransfer }
} );
