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

    /// Arranjo de vinculantes válidos
    action.validAttachers = [];

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer } = this;

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.StaticBar( {
        name: this.name,
        barText: m.languages.notices.getChoiceText( 'choose-target-item' ),
        isRemovable: true,
        removeHoverText: m.languages.snippets.getUserInterfaceAction( 'cancel' ),
        removeAction: this.cancel.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let targetItem = this.target = yield;

      // Caso só haja um vinculante possível para o equipamento alvo, vincula-o a esse vinculante
      if( this.validAttachers.length == 1 ) targetItem.activate( this.validAttachers[0] )

      // Para caso haja mais de um vinculante possível para o equipamento alvo
      else {
        // Identificadores
        let modal;

        // Inseri modal de seleção do vinculante para o equipamento alvo
        yield modal = new m.SelectModal( {
          text: m.languages.notices.getModalText( 'select-item-attacher' ),
          inputsArray: this.validAttachers.map( function ( attacher ) {
            return {
              text: attacher.content.designation.title + ' (' + ( attacher.isEmbedded ?
                m.languages.snippets.embedded : m.languages.snippets.getSomethingIn( attacher.slot.name.slice( attacher.slot.name.indexOf( '-' ) + 1 ) )
              ) + ')',
              action: function () {
                // Vincula equipamento ao vinculante escolhido
                targetItem.activate( attacher );

                // Prossegue com execução da ação
                return action.currentExecution.next();
              }
            }
          } ),
          isToKeepAfterAction: true
        } ).insert();

        // Remove modal para seleção do vinculante do equipamento
        modal.remove();
      }

      // Aciona ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var [ committerDeck, targetDeck ] = [ this.committer.deck, target.deck ?? target.summoner?.deck ],
          [ committerOwner, targetOwner ] = [ committerDeck?.owner, targetDeck?.owner ],
          formerIsQuiet = m.app.isQuiet;

      // Validação do componente
      if( target instanceof m.CardSlot )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-card' ) );

      // Validação do jogador
      if( committerOwner != targetOwner )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-player-card' ) );

      // Validação do tipo primitivo
      if( !( target instanceof m.Item ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-item' ) );

      // Validação do tipo de vinculação
      if( target.isEmbedded )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-external-item' ) );

      // Validação da atividade
      if( target.activity != 'suspended' )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-suspended' ) );

      // Para caso alvo do equipamento seja um humanoide
      if( target.content.typeset.attachability == m.Humanoid ) {
        // Caso equipamento não possa ser vinculado ao acionante, invalida-o
        if( !m.Item.validateAttacher( target, this.committer ) ) return false;

        // Adiciona o acionante ao arranjo de vinculantes válidos
        this.validAttachers.push( this.committer );

        // Prossegue com execução da ação
        return this.currentExecution.next( target );
      }

      // Força para ativada configuração 'isQuiet'
      m.app.isQuiet = true;

      // Captura vinculados que podem ser o vinculante do alvo passado
      this.validAttachers = this.validAttachers.concat( this.committer.getAllCardAttachments().filter(
        attachment => attachment instanceof m.Weapon && m.Item.validateAttacher( target, attachment )
      ) );

      // Restaura configuração 'isQuiet' para seu valor original
      m.app.isQuiet = formerIsQuiet;

      // Validação de vinculantes válidos para o alvo
      if( !this.validAttachers.length )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'no-valid-attachers' ) );

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Limpa dados relativos à ação
    action.clearData = function () {
      // Limpa arranjo de vinculantes válidos
      while( this.validAttachers.length ) this.validAttachers.shift();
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

/// Inclusão de ação no arranjo de ações
m.data.actions.push( ActionEquip );
