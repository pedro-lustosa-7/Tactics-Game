// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellAttract = function ( config = {} ) {
  // Iniciação de propriedades
  SpellAttract.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellAttract.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Metoth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellAttract );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-attract';

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.CardSlot;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'persistent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 4;

    /// Ativa efeito da magia
    effects.enable = function () {
      // Não executa função caso magia não esteja em uso
      if( !spell.isInUse ) return false;

      // Identificadores
      var postCombat = matchFlow.round.getChild( 'post-combat-break-period' );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( target instanceof typeset.attachability );

      // Adiciona evento para preparar efeito a ocorrer no pós-combate
      m.events.flowChangeEnd.begin.add( postCombat, postCombat.setSpellEffect, { context: spell } );

      // Retorna magia
      return spell;
    }

    /// Desativa efeito da magia
    effects.disable = function () {
      // Não executa função caso magia não esteja em uso
      if( !spell.isInUse ) return this;

      // Identificadores
      var postCombat = matchFlow.round.getChild( 'post-combat-break-period' );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( target instanceof typeset.attachability );

      // Remove evento para preparar efeito a ocorrer no pós-combate
      m.events.flowChangeEnd.begin.remove( postCombat, postCombat.setSpellEffect, { context: spell } );

      // Retorna magia
      return spell;
    }

    /// Aplica efeito da magia a ser resolvido no pós-combate
    effects.applyPostCombatEffect = function () {

    }

    // Atribuição de propriedades de 'coins'
    let coins = spell.coins;

    /// Atual
    coins.current = 20;
  }

  // Ordem inicial das variações desta carta na grade
  SpellAttract.gridOrder = m.data.cards.spells.push( SpellAttract );
}

/// Propriedades do protótipo
SpellAttract.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: SpellAttract }
} );
