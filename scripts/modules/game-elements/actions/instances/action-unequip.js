// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionUnequip = function ( config = {} ) {
  // Iniciação de propriedades
  ActionUnequip.init( this );

  // Identificadores
  var { committer } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Humanoid );
    m.oAssert( !committer.isToken );
    m.oAssert( committer.activity == 'active' );
    m.oAssert( committer.getAllAttachments( 'external' ).some( attachment => attachment instanceof m.Equipment ) );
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
      var { committer } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: m.languages.notices.getMiscText( 'choose-target-equipment' ),
        cancelAction: this.cancel.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Suspende equipamento alvo
      target.inactivate( 'suspended' );

      // Aciona ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var [ committerDeck, targetDeck ] = [ this.committer.deck, target.deck ?? target.summoner?.deck ],
          [ committerOwner, targetOwner ] = [ committerDeck?.owner, targetDeck?.owner ];

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card ? null : m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-card' ), 'red', 'lowered' );

      // Validação do jogador
      if( committerOwner != targetOwner )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-player-card' ), 'red', 'lowered' );

      // Validação do tipo primitivo
      if( !( target instanceof m.Equipment ) )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-equipment' ), 'red', 'lowered' );

      // Validação do tipo de vinculação
      if( target.isEmbedded )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-external-equipment' ), 'red', 'lowered' );

      // Validação da atividade
      if( target.activity != 'active' )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-active' ), 'red', 'lowered' );

      // Validação do dono
      if( !this.committer.getAllAttachments( 'external' ).includes( target ) )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-owned-by-committer' ), 'red', 'lowered' );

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
  ActionUnequip.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-unequip' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Humanoid );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || eventCategory == 'card-content' );
    }

    // Para caso carta tenha ao menos 1 equipamento externo lhe vinculado
    if( card.getAllAttachments( 'external' ).some( attachment => attachment instanceof m.Equipment ) ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionUnequip( { committer: card } ) );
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
