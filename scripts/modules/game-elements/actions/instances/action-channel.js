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

    /// Estágios em que ação pode ser acionada
    action.targetStages = [ m.AllocationStep, m.CombatPeriod ];

    /// Componentes a serem animados pela ação
    action.animationTargets = [ 'committer', 'target', 'target.target' ];

    /// Converte ação em um objeto literal
    action.toObject = function () {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( this.committer );

      // Retorna objeto a representar ação
      return {
        constructorName: this.constructor.name,
        committer: this.committer.getMatchId(),
        target: this.target.getMatchId(),
        spellTarget: this.target.target?.getMatchId() ?? null,
        manaToAssign: this.committer.content.stats.combativeness.channeling.mana.assigned
      };
    }

    /// Prepara ação propagada para ser executada
    action.prepareExecution = function ( actionObject = {} ) {
      // Identificadores pré-validação
      var { spellTarget, manaToAssign } = actionObject;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( !spellTarget || typeof spellTarget == 'string' );
        m.oAssert( Number.isInteger( manaToAssign ) && manaToAssign >= 0 );
      }

      // Quando existente, atribui à ação o alvo de sua magia
      if( spellTarget ) this.target.target = m.data.getFromMatchId( spellTarget );

      // Atribui ao acionante da magia mana a ser gasto com ela
      this.committer.content.stats.combativeness.channeling.mana.assigned = manaToAssign;
    }

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer } = this,
          manaToAssign = committer.content.stats.combativeness.channeling.mana.assigned;

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Se ainda inexistente, define alvo da ação
      let targetSpell = this.target ??= yield this.selectTarget( 'choose-target-spell' );

      // Se ainda inexistente e quando aplicável, define alvo da magia
      let spellTarget = targetSpell.target ??= !targetSpell.content.typeset.attachability ? null : yield this.selectTarget( 'choose-target-for-spell' );

      // Determinação do custo de fluxo
      setFlowCost: {
        // Define custo de fluxo da ação como igual ao do para canalização da magia alvo
        this.flowCost = targetSpell.content.stats.current.flowCost.toChannel;

        // Acrescenta penalidade de custo de fluxo de condições que a tenham
        committer.conditions.filter( condition => condition.getFlowCostPenalty ).forEach( condition => this.flowCost += condition.getFlowCostPenalty() );
      }

      // Determinação do custo de mana para canalização
      setManaCost: {
        // Não executa bloco caso magia não tenha custo de mana para canalização
        if( !targetSpell.content.stats.current.manaCost.toChannel.min ) break setManaCost;

        // Não executa bloco caso mana a ser atribuído para a magia já tenha sido definido
        if( manaToAssign ) break setManaCost;

        // Identificadores
        let spellPath = targetSpell.content.typeset.path,
            manaCost = targetSpell.content.stats.current.manaCost.toChannel,
            channelerMana = committer.content.stats.combativeness.channeling.mana,
            adjustedMana = {
              min: targetSpell.applyPolarityBurden( manaCost.min, committer ),
              max: targetSpell.applyPolarityBurden( manaCost.max, committer )
            },
            modal;

        // Define custo de mana da magia, imediatamente caso [seja fixo/canalizador apenas possa pagar custo mínimo] ou, do contrário, via uma modal
        [ adjustedMana.max, channelerMana.current[ spellPath ] ].includes( adjustedMana.min ) ?
          manaToAssign = manaCost.min :
          yield modal = new m.PromptModal( {
            name: 'mana-cost-modal',
            text: m.languages.notices.getModalText( 'assign-mana-cost', { polarityBurden: manaCost.max != adjustedMana.max } ),
            inputConfig: configManaCostModal.bind( this ),
            action: assignMana.bind( this ),
            isToKeepAfterAction: true
          } ).insert();

        // Remove modal para definição do mana, quando existente
        modal?.remove();

        // Caso alvo da magia seja um anão e ela tenha sido invalidada por característica 'antimagicEssence', cancela ação
        if( spellTarget instanceof m.Dwarf && !m.Dwarf.validatePotency( targetSpell, targetSpell.gaugePotency( manaToAssign, committer ) ) )
          return this.cancel();

        // Captura mana a ser atribuído após aplicação do ônus de polaridade
        let manaToSpend = targetSpell.applyPolarityBurden( manaToAssign, committer );

        // Para caso mana a ser atribuído seja modificável pelo ônus de polaridade
        if( manaToAssign != manaToSpend ) {
          // Gera modal explicitando valor final do mana a ser gasto, e confirmando se jogador deseja prosseguir ação
          modal = new m.ConfirmationModal( {
            text: m.languages.notices.getModalText( 'confirm-mana-cost-after-polarity-burden', { manaPoints: manaToSpend } ),
            acceptAction: () => action.currentExecution.next( true ),
            declineAction: () => action.currentExecution.next( false ),
            isToKeepAfterAction: true
          } ).insert();

          // Captura decisão do jogador
          let isToProgressAction = yield;

          // Remove modal para confirmar prosseguimento da ação
          modal.remove();

          // Caso jogador não deseje prosseguir ação, cancela-a
          if( !isToProgressAction ) return this.cancel();
        }
      }

      // Ativa magia, caso ela ainda não o tenha sido
      if( targetSpell.activity != 'active' ) targetSpell.activate( committer );

      // Atribui à acionante mana para canalização da magia
      committer.content.stats.combativeness.channeling.mana.assigned = manaToAssign;

      // Aciona ação
      return this.commit();

      // Atribui o mana para canalização da magia
      function assignMana () {
        // Identificadores
        var promptModal = m.app.pixi.stage.children.find( child => child.name == 'mana-cost-modal' ),
            manaCostInput = promptModal?.content.inputsSet.textInput,
            { htmlInput } = manaCostInput ?? {};

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( 'value' in htmlInput );

        // Encerra função caso campo de inserção esteja inválido
        if( !manaCostInput.isValid ) return false;

        // Atribuição do mana
        manaToAssign = Number( htmlInput.value );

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
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-card' ) );

      // Validação do jogador
      if( committerOwner != targetOwner )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-player-card' ) );

      // Validação do tipo primitivo
      if( !( target instanceof m.Spell ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-spell' ) );

      // Validação [da atividade/do dono]
      if( target.activity != 'suspended' && target.owner != this.committer )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-spell-suspended-or-owned' ) );

      // Validação do uso
      if( target.isInUse )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-in-disuse' ) );

      // Validação da senda
      if( !channelerPaths[ target.content.typeset.path ].skill )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-in-channeler-paths' ) );

      // Para caso etapa atual seja a da alocação
      if( m.GameMatch.current.flow.step instanceof m.AllocationStep ) {
        // Validação do tipo de magia
        if( target.content.typeset.duration != 'persistent' && target.content.typeset.attachability != m.Spell )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'allocation-step-spell-targets' ) );
      }

      // Para magias com custo de mana para canalização
      if( target.content.stats.current.manaCost.toChannel.min ) {
        // Validação do custo de mana para canalização
        if( !m.Spell.validateManaCost( target, this.committer ) ) return false;
      }

      // Para magias com custo de fluxo para canalização
      if( target.content.stats.current.flowCost.toChannel ) {
        // Identificadores
        let spellFlowCost = target.content.stats.current.flowCost;

        // Validação do custo de fluxo de canalização máximo
        if( spellFlowCost.toChannel > spellFlowCost.maxChanneling )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'spell-over-max-channeling-flow-cost' ) );

        // Validação padrão do custo de fluxo de ações
        if( !m.GameAction.validateFlowCost( this.committer, spellFlowCost.toChannel ) ) return false;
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
          formerOwner = this.target.owner;

      // Para que alvo da magia seja validado, define temporariamente seu dono como o acionante
      this.target.owner = this.committer;

      // Aplica validação do alvo da magia
      let spellTargetValidation = m.Spell.validateTarget( this.target, target );

      // Redefine dono da magia para o original
      this.target.owner = formerOwner;

      // Prossegue com execução da ação em função de se alvo da magia foi validado ou não
      return spellTargetValidation ? this.currentExecution.next( target ) : false;
    }

    /// Revalida ação, para a ratificar ante eventuais mudanças durante seu progresso
    action.revalidate = function () {
      // Identificadores
      var { committer, target: targetSpell } = this,
          { target: spellTarget } = targetSpell,
          committerOwner = ( committer.deck ?? committer.summoner.deck ).owner,
          formerIsQuiet = m.app.isQuiet;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( m.GameAction.currents.some( action => action == this ) );
        m.oAssert( committer.readiness.status == 'occupied' );
      }

      // Invalida ação caso magia alvo não esteja ativa
      if( targetSpell.activity != 'active' ) return false;

      // Invalida ação caso magia alvo já esteja em uso
      if( targetSpell.isInUse ) return false;

      // Invalida ação caso acionante não esteja mais em uma casa controlada por seu jogador
      if( committer.slot.getController() != committerOwner ) return false;

      // Invalida ação caso acionante não possa mais pagar custo de mana atribuído para a canalização da magia
      if( !m.Spell.validateManaCost( targetSpell, committer, 'assigned' ) ) return false;

      // Invalida ação caso custo de fluxo gasto esteja acima do máximo para canalização
      if( committer.actions.spentFlowCost > targetSpell.content.stats.current.flowCost.maxChanneling ) return false;

      // Invalida ação caso acionante não atenda mais requisitos definidos pela magia para sua canalização
      if( targetSpell.content.effects.validateOwner && !targetSpell.content.effects.validateOwner( committer ) ) return false;

      // Para magias com alvo
      if( spellTarget ) {
        // Força para ativada configuração 'isQuiet'
        m.app.isQuiet = true;

        // Captura resultado da validação do alvo da magia
        let isValidSpellTarget = m.Spell.validateTarget( targetSpell, spellTarget );

        // Restaura configuração 'isQuiet' para seu valor original
        m.app.isQuiet = formerIsQuiet;

        // Invalida ação caso alvo de sua magia não seja mais válido
        if( !isValidSpellTarget ) return false;
      }

      // Indica que ação foi revalidada com sucesso
      return true;
    }

    /// Operação a ser executada quando ação terminar sua conclusão
    action.finishExecution = function ( eventData = {} ) {
      // Identificadores
      var { actionTarget: target } = eventData;

      // Usa magia
      target.use();
    }

    /// Limpa dados relativos à ação
    action.clearData = function ( eventData = {} ) {
      // Identificadores
      var { eventType, actionTarget: spell } = eventData;

      // Zera custo de fluxo da ação
      this.flowCost = 0;

      // Encerra função caso ação tenha sido concluída
      if( eventType == 'finish' ) return;

      // Encerra função caso alvo não tenha sido definido
      if( !spell ) return;

      // Limpa dados da magia alvo da ação
      spell.clearData();

      // Para caso magia alvo da ação já tenha um dono
      if( spell.owner ) {
        // Limpa mana atribuído para canalização da magia
        spell.owner.content.stats.combativeness.channeling.mana.assigned = 0;

        // Caso dono seja um gnomo, suspende magia, segundo característica 'sharedMagic'
        if( spell.owner instanceof m.Gnome ) spell.inactivate( 'suspended' );
      }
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
        actionIndex = card.actions.findIndex( action => action.name == 'action-channel' ),
        cardOwner = ( card.deck ?? card.summoner.deck ).owner;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( card.content.stats.combativeness.channeling );
      m.oAssert( !eventCategory || [ 'card-activity', 'field-slot-card-change' ].includes( eventCategory ) );
    }

    // Para caso carta esteja ativa e em uma casa controlada por seu jogador
    if( card.activity == 'active' && card.slot.getController() == cardOwner ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionChannel( { committer: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }

  // Realiza verificações de disponibilidade de ação para suas cartas alvo
  ActionChannel.checkAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: slot, eventCategory } = eventData,
        targetCards = slot.cards.filter(
          card => card.listeners( 'field-slot-card-change-end-enter' ).some( listener => listener == this.controlAvailability )
        );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( eventCategory == 'field-slot-card-change' );
      m.oAssert( slot instanceof m.EngagementZone );
    }

    // Apenas executa função caso período atual seja o do combate
    if( !( m.GameMatch.current.flow.period instanceof m.CombatPeriod ) ) return;

    // Realiza o controle da ação para as cartas que a podem acionar
    for( let card of targetCards ) this.controlAvailability( { eventTarget: card } );
  }
}

/// Propriedades do protótipo
ActionChannel.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionChannel }
} );

/// Inclusão de ação no arranjo de ações
m.data.actions.push( ActionChannel );
