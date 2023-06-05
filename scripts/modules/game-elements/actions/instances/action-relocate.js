// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionRelocate = function ( config = {} ) {
  // Iniciação de propriedades
  ActionRelocate.init( this );

  // Identificadores
  var { committer } = config,
      matchFlow = m.GameMatch.current?.flow;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Being );
    m.oAssert( !( matchFlow?.step instanceof m.DeploymentStep ) || committer instanceof m.Halfling );
    m.oAssert( committer.activity == 'active' );
  }

  // Configurações pré-superconstrutor

  /// Em períodos do combate, ajusta subtipo de acionamento para parcial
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

    /// Estágios em que ação pode ser acionada
    action.targetStages = [ m.DeploymentStep, m.CombatPeriod, m.RedeploymentPeriod ];

    /// Identifica nome da superação
    action.superActionName = 'action-move';

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer } = this;

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.StaticBar( {
        name: this.name,
        barText: m.languages.notices.getChoiceText( 'choose-target-card-slot' ),
        isRemovable: true,
        removeHoverText: m.languages.snippets.getUserInterfaceAction( 'cancel' ),
        removeAction: this.cancel.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Para caso casa alvo seja de uma grade do campo e tenha um ocupante
      if( target instanceof m.FieldGridSlot && target.card ) {
        // Identificadores
        let targetOccupant = target.card,
            committerSlot = committer.slot;

        // Remove do campo acionante e ocupante do alvo
        for( let card of [ committer, targetOccupant ] ) target.environment.remove( card );

        // Posiciona ocupante do alvo em casa original do acionante
        target.environment.put( targetOccupant, committerSlot.name );

        // Captura ação 'posicionar' do ocupante original do alvo
        let relocateAction = targetOccupant.actions.find( action => action instanceof ActionRelocate );

        // Simula execução da ação 'relocar' do ocupante original do alvo
        relocateAction.currentExecution = relocateAction.execute();

        // Aciona ação 'posicionar' do ocupante original do alvo
        relocateAction.commit();
      }

      // Posiciona acionante em casa alvo
      target.environment.put( committer, target.name );

      // Aciona ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var committerDeck = this.committer.deck ?? this.committer.summoner.deck,
          committerOwner = committerDeck.owner;

      // Validação do componente
      if( target instanceof m.Card )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-card-slot' ) );

      // Validação da distinção de alvo
      if( this.committer.slot == target )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-not-be-committer-card-slot' ) );

      // Validação para casas em grades do campo
      if( target instanceof m.FieldGridSlot ) {
        // Validação do jogador
        if( committerOwner != target.owner )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-not-be-opponent-component' ) );

        // Validação para casas ocupadas
        if( target.card ) {
          // Identificadores
          let matchFlow = m.GameMatch.current.flow,
              openMovesCount = matchFlow.moves[ committerOwner.parity ].filter( move => move.isOpen ).length;

          // Validação da ação
          if( !target.card.actions.some( action => action instanceof ActionRelocate ) )
            return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-occupant-able-to-commit-relocate' ) );

          // Validação da jogada
          if( !( matchFlow.period instanceof m.CombatPeriod ) && openMovesCount < 2 ) {
            // Antes de invalidar alvo, considera característica 'adaptiveTactics', de humanos
            if( openMovesCount + m.Human.adaptiveTacticsOnMutualMoves( this.committer, target.card ) < 2 )
              return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-occupant-able-to-do-distinct-move' ) );
          }
        }
      }

      // Validação para zonas de engajamento
      else if( target instanceof m.EngagementZone ) {
        // Validação do período
        if( !( m.GameMatch.current.flow.period instanceof m.CombatPeriod ) )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-field-grid-slot' ) );

        // Validação da ocupação
        if( !target.cards.length )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'engagement-zone-target-must-be-occupied' ) );

        // Validação do limite de cartas
        if( target.cards[ committerOwner.parity ].length >= m.EngagementZone.maxCards )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-not-have-max-player-occupants' ) );
      }

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = 'dedicated';

    /// Subtipo de acionamento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionRelocate.controlAvailability = function ( eventData = {} ) {
    // Não executa função caso esse construtor esteja no arranjo de ações acionadas da carta alvo
    if( eventData.eventTarget.actions.singleCommitments.includes( ActionRelocate ) ) return;

    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-relocate' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( !( m.GameMatch.current?.flow.step instanceof m.DeploymentStep ) || card instanceof m.Halfling );
      m.oAssert( !eventCategory || eventCategory == 'card-activity' );
    }

    // Para caso carta esteja ativa
    if( card.activity == 'active' ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionRelocate( { committer: card } ) );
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

/// Inclusão de ação no arranjo de ações
m.data.actions.push( ActionRelocate );
