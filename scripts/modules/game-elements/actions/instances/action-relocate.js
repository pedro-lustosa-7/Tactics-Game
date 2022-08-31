// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionRelocate = function ( config = {} ) {
  // Iniciação de propriedades
  ActionRelocate.init( this );

  // Identificadores
  var { committer } = config,
      gameFlow = m.GameMatch.current?.flow;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Being );
    m.oAssert( !( gameFlow?.step instanceof m.DeploymentStep ) || committer instanceof m.Halfling );
    m.oAssert( committer.activity == 'active' );
  }

  // Configurações pré-superconstrutor

  /// Em períodos do combate, ajusta subtipo de acionamento para parcial
  if( gameFlow?.period instanceof m.CombatPeriod ) this.commitment.subtype = 'partial'

  /// Em etapas da mobilização, ajusta tipo de iteratividade para singular
  else if( gameFlow?.step instanceof m.DeploymentStep ) this.iterativity = 'single';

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
      var { committer } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: m.languages.notices.getMiscText( 'choose-target-card-slot-or-card' ),
        cancelAction: this.cancel.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Posiciona acionante em casa alvo
      committer.activate( target.name );

      // Aciona ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var committerDeck = this.committer.deck ?? this.committer.summoner.deck,
          committerOwner = committerDeck.owner;

      // Encerra função caso alvo seja uma casa com uma carta
      if( target.card instanceof m.Card ) return null;

      // Validação do jogador
      if( committerOwner != ( target.owner ?? target.deck?.owner ?? target.summoner?.deck.owner ) )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-player-component' ), 'red', 'lowered' );

      // Validação para cartas
      if( target instanceof m.Card ) {
        // Identificadores
        let committerSlot = this.committer.slot,
            targetSlot = target.slot;

        // Validação da distinção de alvo
        if( this.committer == target )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-not-be-committer' ), 'red', 'lowered' );

        // Validação da atividade
        if( target.activity != 'active' )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'card-target-must-be-active' ), 'red', 'lowered' );

        // Validação da localização
        if( !this.committer.slot.environment.grids[ committerOwner.parity ].cards.includes( target ) )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-in-player-grid' ), 'red', 'lowered' );

        // Validação da ação
        if( !target.actions.some( action => action instanceof ActionRelocate ) )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-able-to-commit-relocate' ), 'red', 'lowered' );

        // Validação da jogada
        if( m.GameMatch.current.flow.moves[ committerOwner.parity ].filter( move => move.isOpen ).length < 2 )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-able-to-do-distinct-move' ), 'red', 'lowered' );

        // Remove do campo alvo e acionante
        for( let card of [ this.committer, target ] ) m.GameMatch.current.environments.field.remove( card );

        // Posiciona alvo em casa original do acionante
        target.activate( committerSlot.name );

        // Aciona ação de alvo
        target.actions.find( action => action instanceof ActionRelocate ).commit();

        // Ajusta alvo para que seja a casa original da carta alvo
        target = targetSlot;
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
