// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionChannel = function ( config = {} ) {
  // Iniciação de propriedades
  ActionChannel.init( this );

  // Identificadores
  var { committer } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Being );
    m.oAssert( committer.content.stats.combativeness.channeling );
    m.oAssert( committer.activity == 'active' );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionChannel.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionChannel );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-channel';

    /// Palcos do fluxo
    action.targetStages = [ m.AllocationStep, m.CombatPeriod ];

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      let actionTargetBar = new m.RemovableBar( {
        name: this.name,
        barText: m.languages.notices.getMiscText( 'choose-target-spell' ),
        cancelAction: this.cancel.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let targetSpell = this.target = yield;

      // Remove barra sobre seleção do alvo da ação
      actionTargetBar.remove();

      // Define custo de fluxo da ação como igual ao do para canalização da magia alvo
      this.flowCost = targetSpell.content.stats.current.flowCost.toChannel;

      // Para caso magia tenha um alvo
      if( targetSpell.content.typeset.attachability ) {
        // Monta barra sobre notificação de seleção do alvo da magia
        let spellTargetBar = new m.RemovableBar( {
          name: this.name,
          barText: m.languages.notices.getMiscText( 'choose-target-for-spell' ),
          cancelAction: this.cancel.bind( this )
        } );

        // Interrompe execução da função para seleção do alvo de sua magia
        targetSpell.target = yield;

        // Remove barra sobre seleção do alvo da magia
        spellTargetBar.remove();
      }

      // Para caso magia tenha custo de mana para canalização
      if( targetSpell.content.stats.current.manaCost.toChannel.min ) {
        // Identificadores
        let spellPath = targetSpell.content.typeset.path,
            manaCost = targetSpell.content.stats.current.manaCost.toChannel,
            channelerMana = committer.content.stats.combativeness.channeling.mana,
            adjustedMana = {
              min: targetSpell.applyPolarityBurden( manaCost.min, committer ), max: targetSpell.applyPolarityBurden( manaCost.max, committer )
            };

        // Atribui custo de mana da magia, imediatamente caso [seja fixo/canalizador apenas possa pagar custo mínimo] ou, do contrário, via uma modal
        [ adjustedMana.max, channelerMana.current[ spellPath ] ].includes( adjustedMana.min ) ?
          channelerMana.assigned = manaCost.min :
          yield new m.PromptModal( {
            name: 'mana-cost-modal',
            text: m.languages.notices.getModalText( 'assign-mana-cost', { polarityBurden: manaCost.max != adjustedMana.max } ),
            inputConfig: configManaCostModal.bind( this ),
            action: assignMana.bind( this ),
            isToRemoveAfterAction: true
          } ).insert();
      }

      // Ativa magia, caso ela ainda não o tenha sido
      if( targetSpell.activity != 'active' ) targetSpell.activate( committer );

      // Aciona ação
      yield this.commit();

      // Zera custo de fluxo da ação
      this.flowCost = 0;

      // Usa magia
      targetSpell.use();

      // Retorna ação
      return this;

      // Atribui o mana para canalização da magia
      function assignMana () {
        // Identificadores
        var promptModal = m.app.pixi.stage.children.find( child => child.name == 'mana-cost-modal' ),
            manaCostInput = promptModal?.content.inputsSet.textInput,
            { htmlInput } = manaCostInput ?? {};

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( htmlInput );

        // Encerra função caso campo de inserção esteja inválido
        if( !manaCostInput.isValid ) return false;

        // Atribuição do mana
        this.committer.content.stats.combativeness.channeling.mana.assigned = Number( htmlInput.value );

        // Prossegue com execução da ação
        return this.currentExecution.next();
      }

      // Configura custo de mana
      function configManaCostModal( targetModal, targetInput ) {
        // Identificadores
        var { htmlInput } = targetInput,
            { path: spellPath, duration: spellDuration } = this.target.content.typeset,
            { manaCost } = this.target.content.stats.current,
            channelerMana = this.committer.content.stats.combativeness.channeling.mana.current[ spellPath ],
            adjustedMaxMana = Math.min( channelerMana, manaCost.toChannel.max );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( targetModal instanceof m.PromptModal );
          m.oAssert( targetInput instanceof PIXI.TextInput );
          m.oAssert( targetInput.name == 'mana-cost-modal-input' );
          m.oAssert( spellDuration != 'persistent' || manaCost.toPersist );
        }

        // Ajusta mana máximo para canalização de modo que considere o ônus de polaridade
        while( channelerMana < this.target.applyPolarityBurden( adjustedMaxMana, this.committer ) ) adjustedMaxMana--;

        // Caso magia seja uma persistente, ajusta mana máximo para que seja um múltiplo do custo de persistência
        if( spellDuration == 'persistent' )
          while( adjustedMaxMana % manaCost.toPersist ) adjustedMaxMana--;

        // Configura propriedades do campo de inserção

        /// Texto de aviso
        targetInput.placeholder = m.languages.notices.getModalText( 'assign-mana-cost-placeholder', {
          isPersistent: spellDuration == 'persistent',
          minMana: spellDuration == 'persistent' ? manaCost.toPersist : manaCost.toChannel.min,
          maxMana: adjustedMaxMana
        } );

        /// Quantidade máxima de caracteres
        targetInput.maxLength = 2;

        // Evento para limitar caracteres usáveis para dígitos
        targetInput.addListener( 'input', () => htmlInput.value = htmlInput.value.replace( /\D/g, '' ) );

        // Evento para definir validade do campo de inserção
        targetInput.addListener( 'input', () => targetInput.isValid =
          htmlInput.value >= manaCost.toChannel.min && htmlInput.value <= adjustedMaxMana &&
          ( spellDuration != 'persistent' || htmlInput.value % manaCost.toPersist == 0 )
        );
      }
    }

    /// Valida alvos da ação
    action.validateTarget = function ( target ) {
      // Delega validação em função do alvo a ser definido
      return !this.target ? this.validateSpell( target ) : this.validateSpellTarget( target );
    }

    /// Valida magia da ação
    action.validateSpell = function ( target ) {
      // Identificadores
      var [ committerDeck, targetDeck ] = [ this.committer.deck, target.deck ?? target.summoner?.deck ],
          [ committerOwner, targetOwner ] = [ committerDeck?.owner, targetDeck?.owner ],
          channelerPaths = this.committer.content.stats.combativeness.channeling.paths;

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card || target.cards?.length && target.cards.some( card => card.oCheckCursorOver() ) ?
          null : m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-card' ) );

      // Validação do jogador
      if( committerOwner != targetOwner )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-player-card' ) );

      // Validação do tipo primitivo
      if( !( target instanceof m.Spell ) )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-spell' ) );

      // Validação [da atividade/do dono]
      if( target.activity != 'suspended' && target.channeler != this.committer )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-spell-suspended-or-active' ) );

      // Validação do uso
      if( target.isInUse )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-in-disuse' ) );

      // Validação da senda
      if( !channelerPaths[ target.content.typeset.path ].skill )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-in-channeler-paths' ) );

      // Para caso etapa atual seja a da alocação
      if( m.GameMatch.current.flow.step instanceof m.AllocationStep ) {
        // Validação do tipo de magia
        if( target.content.typeset.duration != 'persistent' && target.content.typeset.attachability != m.Spell )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'allocation-step-spell-targets' ) );
      }

      // Para magias com custo de mana para canalização
      if( target.content.stats.current.manaCost.toChannel.min ) {
        // Identificadores
        let minMana = target.content.stats.current.manaCost.toChannel.min,
            adjustedMinMana = target.applyPolarityBurden( minMana, this.committer ),
            channelerMana = this.committer.content.stats.combativeness.channeling.mana.current[ target.content.typeset.path ];

        // Validação do custo de mana
        if( channelerMana < adjustedMinMana )
          return m.noticeBar.show(
            m.languages.notices.getNoticeBarText( 'target-mana-cost-must-be-paid', { polarityBurden: minMana != adjustedMinMana } )
          );
      }

      // Para magias com custo de fluxo para canalização
      if( target.content.stats.current.flowCost.toChannel ) {
        // Identificadores
        let gameFlow = m.GameMatch.current.flow,
            spellFlowCost = target.content.stats.current.flowCost;

        // Validação do custo de fluxo de canalização máximo
        if( spellFlowCost.toChannel > spellFlowCost.maxChanneling )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'spell-over-max-channeling-flow-cost' ) );

        // Validação do custo de fluxo para a etapa da alocação
        if( gameFlow.step instanceof m.AllocationStep && this.committer.actions.spentFlowCost + spellFlowCost.toChannel > 5 )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'allocation-step-invalid-flow-cost' ) );

        // Validação do custo de fluxo para a etapa da batalha
        if( gameFlow.block?.name == 'block-1' && +gameFlow.segment.name.slice( gameFlow.segment.name.search( /\d/ ) ) - spellFlowCost.toChannel <= 0 )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'combat-period-invalid-flow-cost' ) );
      }

      // Validação do dono da magia segundo seu efeito, se aplicável
      if( target.content.effects.validateOwner && !target.content.effects.validateOwner( this.committer ) ) return false;

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Valida alvo da magia
    action.validateSpellTarget = function ( target ) {
      // Identificadores
      var spellAttachability = this.target.content.typeset.attachability,
          formerChanneler = this.target.channeler;

      // Para caso alvo da magia seja diferente do escolhido
      if( !( target instanceof spellAttachability ) ) {
        // Notificação de validação para caso alvo escolhido seja uma casa
        if( target instanceof m.CardSlot )
          return target.card || target.cards?.length && target.cards.some( card => card.oCheckCursorOver() ) ?
            null : m.noticeBar.show( m.languages.notices.getNoticeBarText( 'target-must-be-card' ) );

        // Filtra magias cujo alvo seja uma casa e cujo alvo passado tenha sido uma carta no campo
        if( spellAttachability == m.CardSlot && target.slot instanceof m.FieldSlot ) return null;
      }

      // Para que alvo da magia seja validado, define temporariamente seu canalizador como o acionante
      this.target.channeler = this.committer;

      // Aplica validação do alvo da magia
      let spellTargetValidation = m.Spell.validateTarget( this.target, target );

      // Redefine canalizador da magia para seu valor original
      this.target.channeler = formerChanneler;

      // Prossegue com execução da ação em função de se alvo da magia foi validado ou não
      return spellTargetValidation ? this.currentExecution.next( target ) : false;
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = 'dedicated';

    /// Subtipo de acionamento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionChannel.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-channel' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( card.content.stats.combativeness.channeling );
      m.oAssert( !eventCategory || eventCategory == 'card-activity' );
    }

    // Para caso carta esteja ativa
    if( card.activity == 'active' ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionChannel( { committer: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionChannel.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionChannel }
} );
