// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionHandle = function ( config = {} ) {
  // Iniciação de propriedades
  ActionHandle.init( this );

  // Identificadores
  var { committer } = config,
      matchFlow = m.GameMatch.current?.flow;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Humanoid );
    m.oAssert( !committer.isToken );
    m.oAssert( committer.activity == 'active' );
    m.oAssert( committer.getAllCardAttachments().some( attachment => attachment instanceof m.Item && attachment.content.typeset.usage == 'dynamic' ) );
  }

  // Configurações pré-superconstrutor

  /// Em períodos do combate, ajusta tipo e subtipo de acionamento
  if( matchFlow?.period instanceof m.CombatPeriod ) [ this.commitment.type, this.commitment.subtype ] = [ 'dedicated', 'partial' ];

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

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.StaticBar( {
        name: this.name,
        barText: m.languages.notices.getChoiceText( 'choose-target-item-or-committer' ),
        isRemovable: true,
        removeHoverText: m.languages.snippets.getUserInterfaceAction( 'cancel' ),
        removeAction: this.cancel.bind( this )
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
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-card' ) );

      // Validação do jogador
      if( committerOwner != targetOwner )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-player-card' ) );

      // Validação do tipo primitivo
      if( !( target instanceof m.Item ) && this.committer != target )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-item-or-committer' ) );

      // Validação da atividade
      if( target.activity != 'active' )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-active' ) );

      // Para caso o alvo seja um equipamento
      if( target instanceof m.Item ) {
        // Validação do dono
        if( !this.committer.getAllCardAttachments( 'external' ).includes( target ) )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-owned-by-committer' ) );

        // Validação do tipo de uso
        if( target.content.typeset.usage != 'dynamic' )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-usage-must-be-dynamic' ) );

        // Validação do uso do vinculante
        if( !target.isInUse && !target.attacher.isInUse )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-attacher-must-be-in-use' ) );

        // Prossegue com execução da ação
        return this.currentExecution.next( target );
      }

      // Captura equipamentos embutidos dinâmicos do acionante
      let validItems =
        this.committer.getAllCardAttachments( 'embedded' ).filter( attachment =>
          attachment instanceof m.Item && attachment.content.typeset.usage == 'dynamic' && ( attachment.isInUse || attachment.attacher.isInUse )
        );

      // Validação de equipamentos válidos para a ação
      if( !validItems.length )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'no-valid-embedded-item' ) );

      // Caso haja apenas 1 equipamento válido, escolhe-o para prosseguir execução da ação
      if( validItems.length == 1 ) return this.currentExecution.next( validItems[ 0 ] );

      // Inseri modal de seleção do equipamento para a ação
      return new m.SelectModal( {
        text: m.languages.notices.getModalText( 'select-embedded-item' ),
        inputsArray: validItems.map( function ( item ) {
          return {
            text: item.content.designation.title,
            action: () => action.currentExecution.next( item )
          }
        } )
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
    if( card.activity == 'active' && card.getAllCardAttachments().some( card => card instanceof m.Item && card.content.typeset.usage == 'dynamic' ) ) {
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

/// Inclusão de ação no arranjo de ações
m.data.actions.push( ActionHandle );
