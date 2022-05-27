// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionUnequip = function ( config = {} ) {
  // Iniciação de propriedades
  ActionUnequip.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Humanoid );
    m.oAssert( !trigger.isToken );
    m.oAssert( trigger.activity == 'active' );
    m.oAssert( trigger.getAllAttachments( 'external' ).some( attachment => attachment instanceof m.Equipment ) );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionUnequip.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionUnequip );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-unequip';

    /// Palcos do fluxo
    action.targetStages = [ m.RedeploymentPeriod ];

    /// Identifica nome da superação
    action.superActionName = 'action-suspend';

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
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Suspende equipamento alvo
      target.inactivate( 'suspended' );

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

      // Validação do tipo primitivo
      if( !( target instanceof m.Equipment ) )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser um equipamento.', 'warning', 'lowered' ) :
          false;

      // Validação do tipo de vinculamento
      if( target.isEmbedded )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser um equipamento externo.', 'warning', 'lowered' ) :
          false;

      // Validação da atividade
      if( target.activity != 'active' )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve estar ativo.', 'warning', 'lowered' ) :
          false;

      // Validação do dono
      if( !this.trigger.getAllAttachments( 'external' ).includes( target ) )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser um pertence de acionante.', 'warning', 'lowered' ) :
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
  ActionUnequip.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-unequip' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Humanoid );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || eventCategory == 'attachability-change' );
    }

    // Para caso carta tenha ao menos 1 equipamento externo lhe vinculado
    if( card.getAllAttachments( 'external' ).some( attachment => attachment instanceof m.Equipment ) ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionUnequip( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionUnequip.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionUnequip }
} );
