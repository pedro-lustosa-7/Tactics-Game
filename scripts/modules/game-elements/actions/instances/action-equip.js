// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionEquip = function ( config = {} ) {
  // Iniciação de propriedades
  ActionEquip.init( this );

  // Identificadores
  var { committer } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Humanoid );
    m.oAssert( !committer.isToken );
    m.oAssert( committer.activity == 'active' );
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
    action.superActionName = 'action-activate';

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
      if( target.activity != 'suspended' )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-suspended' ), 'red', 'lowered' );

      // Caso o alvo do equipamento seja um humanoide, tenta o equipar em acionante, e, havendo sucesso, prossegue com execução da ação
      if( target.content.typeset.attachability == m.Humanoid ) return target.activate( this.committer ) ? this.currentExecution.next( target ) : false;

      // Captura vinculados que podem ser o vinculante do alvo passado
      let validAttachers = this.committer.getValidAttachments( target.content.effects.validateAttacher );

      // Validação de vinculantes válidos para o alvo
      if( !validAttachers.length )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'no-valid-attachers' ), 'red', 'lowered' );

      // Caso haja apenas 1 vinculante válido, tenta vincular a ele equipamento alvo, e, havendo sucesso, prossegue com execução da ação
      if( validAttachers.length == 1 ) return target.activate( validAttachers[ 0 ] ) ? this.currentExecution.next( target ) : false;

      // Inseri modal de seleção do vinculante para o equipamento alvo
      return new m.SelectModal( {
        text: m.languages.notices.getModalText( 'select-equipment-attacher' ),
        inputsArray: validAttachers.map( function ( attacher ) {
          return {
            text: attacher.content.designation.title + ' (' + ( attacher.isEmbedded ?
              m.languages.snippets.embedded : m.languages.snippets.getSomethingIn( attacher.slot.name.slice( attacher.slot.name.indexOf( '-' ) + 1 ) )
            ) + ')',
            action: function () {
              // Tenta vincular equipamento ao vinculante escolhido, e, caso isso não tenha sido possível, emite som de ação negada
              if( !target.activate( attacher ) ) return m.assets.audios.soundEffects[ 'click-deny' ].play();

              // Emite som de avanço da ação
              m.assets.audios.soundEffects[ 'click-next' ].play();

              // Prossegue com execução da ação
              return action.currentExecution.next( target );
            }
          }
        } ),
        isToRemoveAfterAction: true,
        isSilent: true
      } ).insert();
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = 'dedicated';

    /// Subtipo de acionamento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionEquip.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-equip' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Humanoid );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || eventCategory == 'card-activity' );
    }

    // Para caso carta esteja ativa
    if( card.activity == 'active' ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionEquip( { committer: card } ) );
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
