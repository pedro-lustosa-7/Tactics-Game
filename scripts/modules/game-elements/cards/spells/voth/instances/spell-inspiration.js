// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellInspiration = function ( config = {} ) {
  // Iniciação de propriedades
  SpellInspiration.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellInspiration.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Voth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellInspiration );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-inspiration';

    /// Magia Oposta
    spell.oppositeSpell = m.SpellSubmission;

    /// Indica se magia deve ser vinculada ao alvo
    spell.isToAttach = true;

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
    typeset.polarity = 'positive';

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

      // Invalida alvo caso ele não tenha concluído todas suas jogadas
      if( beingMoves.some( move => move.development < 1 ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-have-finished-all-moves' ) );

      // Invalida alvo caso ele não esteja esgotado
      if( target.readiness.status != 'exhausted' )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-exhausted' ) );

      // Indica que alvo é válido
      return true;
    }

    /// Provoca efeito relativo ao uso da magia
    effects.useEffect = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, eventTarget } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'card-use' && eventType == 'use-in' && eventTarget == spell );

      // Caso efeito da magia esteja inativo, indica que ela não deve ser sustentada
      if( !this.isEnabled ) return spell.isToStopSustain = true;

      // Delega operação para função em comum com 'sustainEffect'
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

      // Não executa operação caso vontade de alvo não seja maior ou igual que 10 menos o custo de uso sustentado atual da magia
      if( 10 - sustainedMana > beingWill ) return;

      // Reprepara alvo
      being.reprepare();

      // Indica que magia não deve (mais) ser sustentada
      spell.isToStopSustain = true;
    }

    // Atribuição de propriedades de 'coins'
    let coins = spell.coins;

    /// Atual
    coins.current = 40;
  }

  // Ordem inicial das variações desta carta na grade
  SpellInspiration.gridOrder = m.data.cards.spells.push( SpellInspiration );
}

/// Propriedades do protótipo
SpellInspiration.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: SpellInspiration }
} );
