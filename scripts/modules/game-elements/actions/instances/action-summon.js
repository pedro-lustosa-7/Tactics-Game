// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionSummon = function ( config = {} ) {
  // Iniciação de propriedades
  ActionSummon.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Being );
    m.oAssert( !trigger.isToken );
    m.oAssert( trigger.activity == 'active' );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionSummon.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionSummon );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-summon';

    /// Palcos do fluxo
    action.targetStages = [ m.DeploymentStep, m.RedeploymentPeriod ];

    /// Iteratividade
    action.iterativity = 'single';

    /// Ficha a ser convocada
    action.token = null;

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { trigger, token } = this,
          barText = token instanceof m.Golem ?
            'Escolhe a tropa a ser findada para a convocação, com um duplo clique.' : 'Escolhe a casa para a convocação, com um duplo clique.';

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( token instanceof m.Being );
        m.oAssert( token.isToken );
      }

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: barText,
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Caso ficha a ser convocada seja uma de golem, finda o ente na casa alvo
      if( token instanceof m.Golem ) target.card.inactivate( 'ended' );

      // Ativa convocação em casa alvo
      trigger.summon( token, target.name );

      // Nulifica ficha da ação
      this.token = null;

      // Comete ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var { token } = this,
          triggerDeck = this.trigger.deck,
          triggerOwner = triggerDeck?.owner;

      // Validação para caso ficha a ser convocada seja um golem
      if( token instanceof m.Golem ) {
        // Validação do componente
        if( target instanceof m.CardSlot )
          return target.card ? null : m.app.isVerbose ?
            m.noticeBar.show( 'O alvo deve ser uma carta.', 'warning', 'lowered' ) :
            false;

        // Validação do jogador
        if( triggerOwner != ( target.deck?.owner ?? target.summoner?.deck.owner ) )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo deve ser uma carta tua.', 'warning', 'lowered' ) :
            false;

        // Validação da raça
        if( !( target instanceof m.Humanoid ) )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo deve ser um humanoide.', 'warning', 'lowered' ) :
            false;

        // Validação da atividade
        if( target.activity != 'active' )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo deve estar ativo.', 'warning', 'lowered' ) :
            false;

        // Validação da localização
        if( !this.trigger.slot.environment.grids[ triggerOwner.parity ].cards.includes( target ) )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo deve estar em tua grade do campo.', 'warning', 'lowered' ) :
            false;

        // Validação da distinção de alvo
        if( this.trigger == target )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo não deve ser o acionante.', 'warning', 'lowered' ) :
            false;

        // Reajusta alvo para a sua casa
        target = target.slot;
      }
      // Validação para outras fichas a serem convocadas
      else {
        // Validação do componente
        if( target instanceof m.Card || target.card instanceof m.Card )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo deve ser uma casa do campo desocupada.', 'warning', 'lowered' ) :
            false;

        // Validação do jogador
        if( triggerOwner != target.owner )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo deve ser uma casa de tua grade.', 'warning', 'lowered' ) :
            false;
      }

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Determina alvos habilitados para a convocação
    action.getEnabledSummons = function () {
      // Identificadores
      var enabledSummons = {},
          { trigger } = this,
          triggerPaths = trigger.content.stats.combativeness?.channeling?.paths,
          [ triggerDeck, triggerOwner ] = [ this.trigger.deck, this.trigger.deck.owner ],
          fieldGrid = trigger.slot.environment.grids[ triggerOwner.parity ],
          isUsingAnvil = Object.values( trigger.attachments ).flat().some( attachment => attachment.isInUse && attachment instanceof m.ImplementAnvilOfSouls );

      // Validação de convocações
      validateSummons: {
        // Habilita golens caso relíquia 'Bigorna da Animação' esteja em uso e haja ao menos 1 tropa na grade de acionante
        if( isUsingAnvil && fieldGrid.cards.some( card => !card.isToken ) )
          enabledSummons.golem = m.Golem;

        // Encerra validação caso acionante não seja um vothe
        if( !triggerPaths.voth.skill ) break validateSummons;

        // Encerra validação caso todas as cartas da grade alvo do campo estejam ocupadas
        if( fieldGrid.slots.every( slot => slot.card ) ) break validateSummons;

        // Habilita espíritos caso acionante tenha menos de 3
        if( !trigger.summons.spirit || trigger.summons.spirit.length < 3 )
          enabledSummons.spirit = m.Spirit;

        // Habilita tulpas caso acionante tenha menos de 3 e ao menos 2 pontos de mana em Metoth
        if( ( !trigger.summons.tulpa || trigger.summons.tulpa.length < 3 ) && trigger.content.stats.combativeness.channeling.mana.current.metoth >= 2 )
          enabledSummons.spirit = m.Tulpa;

        // Habilita anjos caso magia 'Apelo Celestial' esteja em uso e acionante atenda seus requisitos
        if( triggerDeck.cards.inUse.some( card => card instanceof m.MagicCelestialAppeal && card.content.effects.validateSummoner( trigger ) ) )
          enabledSummons.angel = m.Angel;

        // Habilita demônios caso magia 'Evocação Abissal' esteja em uso e acionante atenda seus requisitos
        if( triggerDeck.cards.inUse.some( card => card instanceof m.MagicAbyssalEvocation && card.content.effects.validateSummoner( trigger ) ) )
          enabledSummons.demon = m.Demon;

        // Habilita salamandras douradas caso magia 'Animação Pirótica' esteja em uso e acionante atenda seus requisitos
        if( triggerDeck.cards.inUse.some( card => card instanceof m.MagicPyroticAnimation && card.content.effects.validateSummoner( trigger, 'golden' ) ) )
          enabledSummons.goldenSalamander = m.GoldenSalamander;

        // Habilita salamandras aniladas caso magia 'Animação Pirótica' esteja em uso e acionante atenda seus requisitos
        if( triggerDeck.cards.inUse.some( card => card instanceof m.MagicPyroticAnimation && card.content.effects.validateSummoner( trigger, 'indigo' ) ) )
          enabledSummons.indigoSalamander = m.IndigoSalamander;
      }

      // Retorna convocações válidas
      return enabledSummons;
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de cometimento
    commitment.type = 'proactive';

    /// Subtipo de cometimento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionSummon.controlAvailability = function ( eventData = {} ) {
    // Não executa função caso esse construtor esteja no arranjo de ações cometidas da carta alvo
    if( eventData.eventTarget.actions.singleCommitments.includes( ActionSummon ) ) return;

    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-summon' ),
        isVothe = Boolean( card.content.stats?.combativeness?.channeling?.paths.voth.skill ),
        isUsingAnvil = Object.values( card.attachments ).flat().some( attachment => attachment.isInUse && attachment instanceof m.ImplementAnvilOfSouls );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || [ 'card-activity', 'card-use' ].includes( eventCategory ) );
    }

    // Para caso carta esteja ativa e seja um vothe ou esteja com a carta 'Bigorna da Animação' em uso
    if( card.activity == 'active' && ( isVothe || isUsingAnvil ) ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionSummon( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionSummon.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionSummon }
} );
