// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellSubmission = function ( config = {} ) {
  // Iniciação de propriedades
  SpellSubmission.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellSubmission.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Voth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellSubmission );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-submission';

    /// Magia Oposta
    spell.oppositeSpell = m.SpellInspiration;

    /// Indica se magia deve ser vinculada ao alvo
    spell.isToAttach = true;

    /// Limpa dados próprios da magia
    spell.clearCustomData = function () {
      // Identificadores
      var { target } = spell,
          occupiedIndex = target.readiness.relatedEffects.occupied.indexOf( this );

      // Caso magia não esteja no arranjo de efeitos que tornam seu alvo ocupado, encerra função
      if( occupiedIndex == -1 ) return;

      // Remove magia do arranjo de efeitos que tornam o alvo ocupado
      target.readiness.relatedEffects.occupied.splice( occupiedIndex, 1 );

      // Atualiza disponibilidade do alvo
      target.readiness.update();
    }

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.BioticBeing;

    /// Disponibilidade
    typeset.availability = 2;

    /// Polaridade
    typeset.polarity = 'negative';

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R2';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para sustentação
    currentManaCost.toSustain = 1;

    /// Custo de mana máximo por uso da magia
    currentManaCost.maxUsage = 4;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentManaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 2;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 2;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Valida o alvo da magia
    effects.validateTarget = function ( target, action ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( target instanceof typeset.attachability );
        m.oAssert( [ m.ActionChannel, m.ActionSustain ].some( constructor => action instanceof constructor ) );
        m.oAssert( action.target == spell );
      }

      // Identificadores
      var beingMoves = m.GameMatch.current.flow.moves.filter( move => move.source == target );

      // Invalida alvo caso ele não tenha jogadas
      if( !beingMoves.length )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-have-moves' ) );

      // Invalida alvo caso ele esteja esgotado
      if( target.readiness.status == 'exhausted' )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-not-be-exhausted' ) );

      // Invalida alvo caso ele esteja vinculado à magia 'Purificação Corporal', ou caso magia 'Santuário' esteja ativa em sua grade
      if( [ m.SpellSanctuary, m.SpellBodyCleansing ].some( constructor => !constructor.validateConditionApply( target, 'condition-possessed', true ) ) )
        return false;

      // Indica que alvo é válido
      return true;
    }

    /// Provoca efeito relativo ao uso da magia
    effects.useEffect = function ( eventData = {} ) {
      // Identificadores pré-validação
      var { eventCategory, eventType, eventTarget } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'card-use' && eventType == 'use-in' && eventTarget == spell );

      // Caso efeito da magia esteja inativo, indica que ela não deve ser sustentada
      if( !this.isEnabled ) return spell.isToStopSustain = true;

      // Identificadores pós-validação
      var { target } = spell;

      // Impede ações em andamento do alvo
      m.GameAction.preventAllActions( m.GameAction.currents.filter( action => action.committer == target ) );

      // Adiciona magia ao arranjo de efeitos que tornam o alvo ocupado
      target.readiness.relatedEffects.occupied.unshift( spell );

      // Atualiza disponibilidade do alvo
      target.readiness.update();

      // Continua operação na função em comum com 'sustainEffect'
      return this.apply();
    }

    /// Provoca efeito relativo à sustentação da magia
    effects.sustainEffect = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, eventTarget } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'card-use' && eventType == 'sustain' && eventTarget == spell );

      // Delega operação para função em comum com 'useEffect'
      return this.apply();
    }

    /// Aplica efeito da magia
    effects.apply = function () {
      // Identificadores
      var { target: being } = spell,
          beingWill = being.content.stats.attributes.current.will,
          spellManaCost = spell.content.stats.current.manaCost,
          sustainedMana = spellManaCost.usage - spellManaCost.toChannel.min;

      // Não executa operação caso vontade de alvo não seja menor ou igual que 1 mais o custo de uso sustentado atual da magia
      if( 1 + sustainedMana < beingWill ) return;

      // Torna alvo possuído
      possessBeing: {
        // Identificadores
        let matchFlow = m.GameMatch.current.flow,
            expireStage = matchFlow.period.getStageFrom( matchFlow.parity, 2 ),
            possessedCondition = new m.ConditionPossessed( { controller: spell.getRelationships().controller } );

        // Remove eventual condição 'possuído' já existente em alvo
        being.conditions.find( condition => condition instanceof m.ConditionPossessed )?.drop();

        // Torna alvo possuído
        possessedCondition.apply( being, expireStage );
      }

      // Indica que magia não deve (mais) ser sustentada
      spell.isToStopSustain = true;
    }

    // Atribuição de propriedades de 'coins'
    let coins = spell.coins;

    /// Atual
    coins.current = 40;
  }

  // Ordem inicial das variações desta carta na grade
  SpellSubmission.gridOrder = m.data.cards.spells.push( SpellSubmission );
}

/// Propriedades do protótipo
SpellSubmission.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: SpellSubmission }
} );
