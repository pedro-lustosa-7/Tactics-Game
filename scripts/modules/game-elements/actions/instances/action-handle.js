// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionHandle = function ( config = {} ) {
  // Iniciação de propriedades
  ActionHandle.init( this );

  // Identificadores
  var { committer } = config,
      gameFlow = m.GameMatch.current?.flow;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Humanoid );
    m.oAssert( !committer.isToken );
    m.oAssert( committer.activity == 'active' );
    m.oAssert( committer.getAllAttachments().some( attachment => attachment instanceof m.Equipment && attachment.content.typeset.usage == 'dynamic' ) );
  }

  // Configurações pré-superconstrutor

  /// Em períodos do combate, ajusta tipo e subtipo de acionamento
  if( gameFlow?.period instanceof m.CombatPeriod ) [ this.commitment.type, this.commitment.subtype ] = [ 'dedicated', 'partial' ];

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionHandle.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionHandle );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-handle';

    /// Palcos do fluxo
    action.targetStages = [ m.AllocationStep, m.CombatPeriod, m.RedeploymentPeriod ];

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe o equipamento alvo ou – para equipamentos embutidos – o acionante, com um duplo clique.',
        cancelAction: this.cancel.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Alterna uso do alvo
      target.isInUse ? target.disuse() : target.use();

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
      if( !( target instanceof m.Equipment ) && this.committer != target )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-equipment-or-committer' ), 'red', 'lowered' );

      // Validação da atividade
      if( target.activity != 'active' )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-active' ), 'red', 'lowered' );

      // Para caso o alvo seja um equipamento
      if( target instanceof m.Equipment ) {
        // Validação do uso
        if( target.content.typeset.usage != 'dynamic' )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-usage-must-be-dynamic' ), 'red', 'lowered' );

        // Validação do dono
        if( !this.committer.getAllAttachments( 'external' ).includes( target ) )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-owned-by-committer' ), 'red', 'lowered' );

        // Validação do uso do vinculante
        if( !target.isInUse && !target.attacher.isInUse )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-attacher-must-be-in-use' ), 'red', 'lowered' );

        // Prossegue com execução da ação
        return this.currentExecution.next( target );
      }

      // Captura equipamentos embutidos dinâmicos do acionante
      let validEquipments =
        this.committer.getAllAttachments( 'embedded' ).filter( attachment =>
          attachment instanceof m.Equipment && attachment.content.typeset.usage == 'dynamic' && ( attachment.isInUse || attachment.attacher.isInUse )
        );

      // Validação de equipamentos válidos para a ação
      if( !validEquipments.length )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'no-valid-embedded-equipment' ), 'red', 'lowered' );

      // Caso haja apenas 1 equipamento válido, escolhe-o para prosseguir execução da ação
      if( validEquipments.length == 1 ) return this.currentExecution.next( validEquipments[ 0 ] );

      // Inseri modal de seleção do equipamento para a ação
      return new m.SelectModal( {
        text: m.languages.notices.getModalText( 'select-embedded-equipment' ),
        inputsArray: validEquipments.map( function ( equipment ) {
          return {
            text: equipment.content.designation.title,
            action: () => action.currentExecution.next( equipment )
          }
        } ),
        isToRemoveAfterAction: true
      } ).insert();
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = 'free';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionHandle.controlAvailability = function ( eventData = {} ) {
    // Não executa função caso esse construtor esteja no arranjo de ações acionadas da carta alvo
    if( eventData.eventTarget.actions.singleCommitments.includes( ActionHandle ) ) return;

    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-handle' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Humanoid );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || [ 'card-activity', 'card-content' ].includes( eventCategory ) );
    }

    // Para caso carta esteja ativa e tenha equipamentos dinâmicos
    if( card.activity == 'active' && card.getAllAttachments().some( card => card instanceof m.Equipment && card.content.typeset.usage == 'dynamic' ) ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionHandle( { committer: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionHandle.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionHandle }
} );
