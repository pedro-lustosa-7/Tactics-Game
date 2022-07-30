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
        barText: 'Escolhe a magia alvo, com um duplo clique.',
        cancelAction: this.cancel.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Remove barra sobre seleção do alvo da ação
      actionTargetBar.remove();

      // Define custo de fluxo da ação como igual ao do para canalização da magia alvo
      this.flowCost = target.content.stats.current.flowCost.toChannel;

      // Para caso magia tenha um alvo
      if( target.content.typeset.attachability ) {
        // Monta barra sobre notificação de seleção do alvo da magia
        let magicTargetsBar = new m.RemovableBar( {
          name: this.name,
          barText: 'Escolhe o alvo da magia, com um duplo clique.',
          cancelAction: this.cancel.bind( this )
        } );

        // Interrompe execução da função para seleção do alvo de sua magia
        let magicTarget = yield;

        // Caso magia ainda esteja sem nenhum alvo, inseri o atual em seu arranjo
        if( !target.targets.length ) target.targets.push( magicTarget );

        // Remove barra sobre seleção do alvo da magia
        magicTargetsBar.remove();
      }

      // Para caso magia tenha custo de mana para canalização
      if( target.content.stats.current.manaCost.toChannel.min ) {
        // Identificadores
        let magicPath = target.content.typeset.path,
            manaCost = target.content.stats.current.manaCost.toChannel,
            channelerMana = committer.content.stats.combativeness.channeling.mana,
            adjustedMana = {
              min: target.applyPolarityBurden( manaCost.min, committer ), max: target.applyPolarityBurden( manaCost.max, committer )
            },
            modalText = 'Atribui o mana para a canalização da magia';

        // Caso ônus de polaridade seja aplicável, acrescenta ao texto da modal de atribuição do mana observação sobre ele
        if( manaCost.max != adjustedMana.max ) modalText += ', desconsiderando o ônus de polaridade';

        // Ajuste final do texto da modal de atribuição do mana
        modalText += '.';

        // Atribui custo de mana da magia, imediatamente caso [seja fixo/canalizador apenas possa pagar custo mínimo] ou, do contrário, via uma modal
        [ adjustedMana.max, channelerMana.current[ magicPath ] ].includes( adjustedMana.min ) ?
          channelerMana.assigned = manaCost.min :
          yield new m.PromptModal( {
            name: 'mana-cost-modal',
            text: modalText,
            inputConfig: configManaCostModal.bind( this ),
            action: assignMana.bind( this ),
            isToRemoveAfterAction: true
          } ).insert();
      }

      // Ativa magia, caso ela ainda não o tenha sido
      if( target.activity != 'active' ) target.activate( committer );

      // Comete ação
      this.commit();

      // Zera custo de fluxo da ação
      this.flowCost = 0;

      // Usa magia
      target.use();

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
            { path: magicPath, duration: magicDuration } = this.target.content.typeset,
            { manaCost } = this.target.content.stats.current,
            channelerMana = this.committer.content.stats.combativeness.channeling.mana.current[ magicPath ],
            adjustedMaxMana = Math.min( channelerMana, manaCost.toChannel.max );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( targetModal instanceof m.PromptModal );
          m.oAssert( targetInput instanceof PIXI.TextInput );
          m.oAssert( targetInput.name == 'mana-cost-modal-input' );
          m.oAssert( magicDuration != 'persistent' || manaCost.toPersist );
        }

        // Ajusta mana máximo para canalização de modo que considere o ônus de polaridade
        while( channelerMana < this.target.applyPolarityBurden( adjustedMaxMana, this.committer ) ) adjustedMaxMana--;

        // Caso magia seja uma persistente, ajusta mana máximo para que seja um múltiplo do custo de persistência
        if( magicDuration == 'persistent' )
          while( adjustedMaxMana % manaCost.toPersist ) adjustedMaxMana--;

        // Configura propriedades do campo de inserção

        /// Texto de aviso
        targetInput.placeholder = magicDuration == 'persistent' ?
          `Apenas múltiplos de ${ manaCost.toPersist }, até ${ adjustedMaxMana }` : `Apenas dígitos, entre ${ manaCost.toChannel.min } e ${ adjustedMaxMana }`;

        /// Quantidade máxima de caracteres
        targetInput.maxLength = 2;

        // Evento para limitar caracteres usáveis para dígitos
        targetInput.addListener( 'input', () => htmlInput.value = htmlInput.value.replace( /\D/g, '' ) );

        // Evento para definir validade do campo de inserção
        targetInput.addListener( 'input', () => targetInput.isValid =
          htmlInput.value >= manaCost.toChannel.min && htmlInput.value <= adjustedMaxMana &&
          ( magicDuration != 'persistent' || htmlInput.value % manaCost.toPersist == 0 )
        );
      }
    }

    /// Valida alvos da ação
    action.validateTarget = function ( target ) {
      // Delega validação em função do alvo a ser definido
      return !this.target ? this.validateMagic( target ) : this.validateMagicTarget( target );
    }

    /// Valida magia da ação
    action.validateMagic = function ( target ) {
      // Identificadores
      var [ committerDeck, targetDeck ] = [ this.committer.deck, target.deck ?? target.summoner?.deck ],
          [ committerOwner, targetOwner ] = [ committerDeck?.owner, targetDeck?.owner ],
          channelerPaths = this.committer.content.stats.combativeness.channeling.paths;

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card ? null : m.noticeBar.show( 'O alvo deve ser uma carta.', 'red', 'lowered' );

      // Validação do jogador
      if( committerOwner != targetOwner )
        return m.noticeBar.show( 'O alvo deve ser uma carta tua.', 'red', 'lowered' );

      // Validação do tipo primitivo
      if( !( target instanceof m.Magic ) )
        return m.noticeBar.show( 'O alvo deve ser uma magia.', 'red', 'lowered' );

      // Validação [da atividade/do dono]
      if( target.activity != 'suspended' && target.channeler != this.committer )
        return m.noticeBar.show( 'O alvo deve estar suspenso, ou deve ser uma magia do acionante.', 'red', 'lowered' );

      // Validação do uso
      if( target.isInUse )
        return m.noticeBar.show( 'O alvo não deve estar em uso.', 'red', 'lowered' );

      // Validação da senda
      if( !channelerPaths[ target.content.typeset.path ].skill )
        return m.noticeBar.show( 'O alvo deve ser de uma senda da que o acionante tenha ao menos 1 nível.', 'red', 'lowered' );

      // Para caso etapa atual seja a da alocação
      if( m.GameMatch.current.flow.step instanceof m.AllocationStep ) {
        // Validação do tipo de magia
        if( target.content.typeset.duration != 'persistent' && target.content.typeset.attachability != m.Magic )
          return m.noticeBar.show( 'O alvo deve ser uma magia persistente, ou deve mirar magias.', 'red', 'lowered' );
      }

      // Para magias com custo de mana para canalização
      if( target.content.stats.current.manaCost.toChannel.min ) {
        // Identificadores
        let minMana = target.content.stats.current.manaCost.toChannel.min,
            adjustedMinMana = target.applyPolarityBurden( minMana, this.committer ),
            channelerMana = this.committer.content.stats.combativeness.channeling.mana.current[ target.content.typeset.path ];

        // Validação do custo de mana
        if( channelerMana < adjustedMinMana )
          return minMana == adjustedMinMana ?
            m.noticeBar.show( 'O acionante deve ter mana suficiente para pagar ao menos o custo mínimo do alvo.', 'red', 'lowered' ) :
            m.noticeBar.show( 'O acionante deve ter mana suficiente para pagar ao menos o custo mínimo do alvo, com seu ônus de polaridade.', 'red', 'lowered' );
      }

      // Para magias com custo de fluxo para canalização
      if( target.content.stats.current.flowCost.toChannel ) {
        // Identificadores
        let gameFlow = m.GameMatch.current.flow,
            targetFlowCost = target.content.stats.current.flowCost.toChannel;

        // Validação do custo de fluxo para a etapa da alocação
        if( gameFlow.step instanceof m.AllocationStep && this.committer.actions.spentFlowCost + targetFlowCost > 5 )
          return m.noticeBar.show( 'O custo de fluxo do alvo somado ao já gasto nesta etapa pelo acionante não deve ultrapassar 5.', 'red', 'lowered' )

        // Validação do custo de fluxo para a etapa da batalha
        else if( gameFlow.block?.name == 'block-1' && +gameFlow.segment.name.slice( gameFlow.segment.name.search( /\d/ ) ) - targetFlowCost <= 0 )
          return m.noticeBar.show( 'O custo de fluxo do alvo deve ser menor que os segmentos restantes deste período.', 'red', 'lowered' );
      }

      // Validação do dono da magia segundo seu efeito, se aplicável
      if( target.content.effects.validateOwner && !target.content.effects.validateOwner( this.committer ) ) return false;

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Valida alvo da magia
    action.validateMagicTarget = function ( target ) {
      // Identificadores
      var targetType = this.target.content.typeset.attachability;

      // Validação da vinculação
      if( !( target instanceof targetType ) ) {
        // Notificação de validação para caso alvo escolhido seja uma casa
        if( target instanceof m.CardSlot )
          return target.card ? null : m.noticeBar.show( 'O alvo deve ser uma carta.', 'red', 'lowered' );

        // Notificação de validação para caso alvo da magia deva ser uma casa
        if( targetType == m.CardSlot ) return null;

        // Notificação de validação padrão
        return m.noticeBar.show(
          `Essa magia apenas pode mirar ${ m.languages.keywords.getAttachability( targetType.name, { plural: true } ).toLowerCase() }.`, 'red', 'lowered'
        );
      }

      // Para caso etapa atual seja a da alocação
      if( m.GameMatch.current.flow.step instanceof m.AllocationStep ) {
        // Validação do jogador
        if( this.committer.deck.owner != ( target.owner ?? target.deck?.owner ?? target.summoner?.deck.owner ) )
          return m.noticeBar.show( 'O alvo deve ser um componente teu.', 'red', 'lowered' );
      }

      // Validação do alvo da magia segundo seu efeito, se aplicável
      if( this.target.content.effects.validateTarget && !this.target.content.effects.validateTarget( target ) ) return false;

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de cometimento
    commitment.type = 'dedicated';

    /// Subtipo de cometimento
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
