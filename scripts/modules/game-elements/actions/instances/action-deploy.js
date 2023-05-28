// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionDeploy = function ( config = {} ) {
  // Iniciação de propriedades
  ActionDeploy.init( this );

  // Identificadores
  var { committer } = config,
      matchFlow = m.GameMatch.current?.flow;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Being );
    m.oAssert( !committer.isToken );
    m.oAssert( !( matchFlow?.period instanceof m.CombatPeriod ) || committer instanceof m.Goblin );
    m.oAssert( committer.activity == 'suspended' );
  }

  // Configurações pré-superconstrutor

  /// Em períodos do combate, ajusta subtipo de acionamento para parcial
  if( matchFlow?.period instanceof m.CombatPeriod ) this.commitment.subtype = 'partial';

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

      // Ativa acionante em casa alvo
      committer.activate( target.name );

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

      // Para caso não se esteja no período do combate
      if( !( m.GameMatch.current.flow.period instanceof m.CombatPeriod ) ) {
        // Validação do tipo de casa
        if( !( target instanceof m.FieldGridSlot ) )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-field-grid-slot' ) );

        // Validação da ocupação
        if( target.card )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-unoccupied-card-slot' ) );

        // Validação do jogador
        if( committerOwner != target.owner )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-player-card-slot' ) );
      }

      // Para caso se esteja no período do combate
      else {
        // Validação do tipo de casa
        if( !( target instanceof m.EngagementZone ) )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-engagement-zone' ) );

        // Validação da ocupação
        if( !target.cards.length )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-occupied-engagement-zone' ) );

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
      if( actionIndex == -1 ) card.actions.push( new ActionDeploy( { committer: card } ) );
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

/// Inclusão de ação no arranjo de ações
m.data.actions.push( ActionDeploy );
