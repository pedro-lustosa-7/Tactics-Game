// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionChannel = function ( config = {} ) {
  // Iniciação de propriedades
  ActionChannel.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Being );
    m.oAssert( trigger.content.stats.combativeness.channeling );
    m.oAssert( trigger.activity == 'active' );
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
      var { trigger } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      let actionTargetBar = new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe a magia alvo, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Remove barra sobre seleção do alvo da ação
      actionTargetBar.remove();

      // Para caso magia tenha um alvo
      if( target.content.typeset.attachability ) {
        // Monta barra sobre notificação de seleção do alvo da magia
        let magicTargetsBar = new m.RemovableBar( {
          name: this.name,
          barText: 'Escolhe o alvo dessa magia.',
          cancelAction: this.dispose.bind( this )
        } );

        // Interrompe execução da função para seleção do alvo de sua magia
        let magicTarget = yield;

        // Caso magia ainda esteja sem nenhum alvo, inseri o atual em seu arranjo
        if( !target.targets.length ) target.targets.push( magicTarget );

        // Remove barra sobre seleção do alvo da magia
        magicTargetsBar.remove();
      }

      // Ativa magia, caso ela ainda não o tenha sido
      if( target.activity != 'active' ) target.activate( trigger );

      // Usa magia
      target.use();

      // Comete ação
      return this.commit();
    }

    /// Valida alvos da ação
    action.validateTarget = function ( target ) {
      // Delega validação em função do alvo a ser definido
      return !this.target ? this.validateMagic( target ) : this.validateMagicTarget( target );
    }

    /// Valida magia da ação
    action.validateMagic = function ( target ) {
      // Identificadores
      var [ triggerDeck, targetDeck ] = [ this.trigger.deck, target.deck ?? target.summoner?.deck ],
          [ triggerOwner, targetOwner ] = [ triggerDeck?.owner, targetDeck?.owner ],
          { channeling } = this.trigger.content.stats.combativeness,
          { paths: channelerPaths } = channeling;

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card ? null : m.noticeBar.show( 'O alvo deve ser uma carta.', 'warning', 'lowered' );

      // Validação do jogador
      if( triggerOwner != targetOwner )
        return m.noticeBar.show( 'O alvo deve ser uma carta tua.', 'warning', 'lowered' );

      // Validação do tipo primitivo
      if( !( target instanceof m.Magic ) )
        return m.noticeBar.show( 'O alvo deve ser uma magia.', 'warning', 'lowered' );

      // Validação [da atividade/do dono]
      if( target.activity != 'suspended' && target.channeler != this.trigger )
        return m.noticeBar.show( 'O alvo deve estar suspenso, ou deve ser uma magia do acionante.', 'warning', 'lowered' );

      // Validação do uso
      if( target.isInUse )
        return m.noticeBar.show( 'O alvo não deve estar em uso.', 'warning', 'lowered' );

      // Validação da senda
      if( !channelerPaths[ target.content.typeset.path ].skill )
        return m.noticeBar.show( 'O alvo deve ser de uma senda da que o acionante tenha ao menos 1 nível.', 'warning', 'lowered' );

      // Para magias com custo de mana para canalização
      if( target.content.stats.current.manaCost.toChannel.min ) {
        // Identificadores
        let magicPolarity = target.content.typeset.polarity,
            magicMinMana = target.content.stats.current.manaCost.toChannel.min,
            channelerPolarity = channelerPaths[ target.content.typeset.path ].polarity,
            channelerMana = channeling.mana.current[ target.content.typeset.path ];

        // Para magias polares, ajusta custo de mana mínimo da magia para que considere ônus de polaridade
        if( ![ 'apolar', channelerPolarity ].includes( magicPolarity ) ) magicMinMana *= 1 + .2 * channelerPaths[ target.content.typeset.path ].skill;

        // Validação do custo de mana
        if( channelerMana < magicMinMana )
          return m.noticeBar.show( 'O acionante deve ter mana suficiente para pagar ao menos o custo de mana mínimo do alvo, com seu eventual ônus de polaridade.', 'warning', 'lowered' );
      }

      // Validação do dono da magia segundo seu efeito, se aplicável
      if( target.content.effects.validateOwner && !target.content.effects.validateOwner( this.trigger ) ) return false;

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Valida alvo da magia
    action.validateMagicTarget = function ( target ) {
      // Identificadores
      var targetType = this.target.content.typeset.attachability;

      // Validação do vinculamento
      if( !( target instanceof targetType ) )
        return m.noticeBar.show(
          `Essa magia apenas pode mirar ${ m.languages.keywords.getAttachability( targetType.name, { plural: true } ).toLowerCase() }.`, 'warning', 'lowered'
        );

      // Validação do alvo da magia segundo seu efeito, se aplicável
      if( this.target.content.effects.validateTarget && !this.target.content.effects.validateTarget( target ) ) return false;

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de cometimento
    commitment.type = 'proactive';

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
      if( actionIndex == -1 ) card.actions.push( new ActionChannel( { trigger: card } ) );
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
