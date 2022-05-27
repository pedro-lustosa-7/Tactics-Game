// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionRelocate = function ( config = {} ) {
  // Iniciação de propriedades
  ActionRelocate.init( this );

  // Identificadores
  var { trigger } = config,
      matchFlow = m.GameMatch.current?.flow;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Being );
    m.oAssert( !( matchFlow?.step instanceof m.DeploymentStep ) || trigger instanceof m.Halfing );
    m.oAssert( trigger.activity == 'active' );
  }

  // Configurações pré-superconstrutor

  /// Em períodos do combate, ajusta subtipo de cometimento para parcial
  if( matchFlow?.period instanceof m.CombatPeriod ) this.commitment.subtype = 'partial'

  /// Em etapas da mobilização, ajusta tipo de iteratividade para singular
  else if( matchFlow?.step instanceof m.DeploymentStep ) this.iterativity = 'single';

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionRelocate.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionRelocate );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-relocate';

    /// Palcos do fluxo
    action.targetStages = [ m.DeploymentStep, m.CombatPeriod, m.RedeploymentPeriod ];

    /// Identifica nome da superação
    action.superActionName = 'action-move';

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { trigger } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe a casa ou carta alvo, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Posiciona acionante em casa alvo
      trigger.activate( target.name );

      // Comete ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var triggerDeck = this.trigger.deck ?? this.trigger.summoner.deck,
          triggerOwner = triggerDeck.owner;

      // Encerra função caso alvo seja uma casa com uma carta
      if( target.card instanceof m.Card ) return null;

      // Validação do jogador
      if( triggerOwner != ( target.owner ?? target.deck?.owner ?? target.summoner?.deck.owner ) )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser um componente teu.', 'warning', 'lowered' ) :
          false;

      // Validação para cartas
      if( target instanceof m.Card ) {
        // Identificadores
        let triggerSlot = this.trigger.slot,
            targetSlot = target.slot;

        // Validação da distinção de alvo
        if( this.trigger == target )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo não deve ser o acionante.', 'warning', 'lowered' ) :
            false;

        // Validação da atividade
        if( target.activity != 'active' )
          return m.app.isVerbose ?
            m.noticeBar.show( 'Sendo uma carta, o alvo deve estar ativo.', 'warning', 'lowered' ) :
            false;

        // Validação da localização
        if( !this.trigger.slot.environment.grids[ triggerOwner.parity ].cards.includes( target ) )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo deve estar em tua grade do campo.', 'warning', 'lowered' ) :
            false;

        // Validação da ação
        if( !target.actions.some( action => action instanceof ActionRelocate ) )
          return m.app.isVerbose ?
            m.noticeBar.show( 'Sendo uma carta, o alvo deve ser capaz de acionar "pocisionar".', 'warning', 'lowered' ) :
            false;

        // Validação da jogada
        if( m.GameMatch.current.flow.moves[ triggerOwner.parity ].filter( move => move.isOpen ).length < 2 )
          return m.app.isVerbose ?
            m.noticeBar.show( 'Sendo uma carta, o alvo deve ser capaz de desenvolver uma jogada distinta da de acionante.', 'warning', 'lowered' ) :
            false;

        // Remove do campo alvo e acionante
        for( let card of [ this.trigger, target ] ) m.GameMatch.current.environments.field.remove( card );

        // Posiciona alvo em casa original do acionante
        target.activate( triggerSlot.name );

        // Comete ação de alvo
        target.actions.find( action => action instanceof ActionRelocate ).commit();

        // Ajusta alvo para que seja a casa original da carta alvo
        target = targetSlot;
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
  ActionRelocate.controlAvailability = function ( eventData = {} ) {
    // Não executa função caso esse construtor esteja no arranjo de ações cometidas da carta alvo
    if( eventData.eventTarget.actions.singleCommitments.includes( ActionRelocate ) ) return;

    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-relocate' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( !( m.GameMatch.current?.flow.step instanceof m.DeploymentStep ) || card instanceof m.Halfing );
      m.oAssert( !eventCategory || eventCategory == 'card-activity' );
    }

    // Para caso carta esteja ativa
    if( card.activity == 'active' ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionRelocate( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionRelocate.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionRelocate }
} );
