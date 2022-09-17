// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellFireball = function ( config = {} ) {
  // Iniciação de propriedades
  SpellFireball.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellFireball.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Powth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellFireball );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-fireball';

    /// Indica se magia é disparada
    spell.isShot = true;

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.CardSlot;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 4;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 5;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 5;
  }

  // Ordem inicial das variações desta carta na grade
  SpellFireball.gridOrder = m.data.cards.spells.push( SpellFireball );
}

/// Propriedades do protótipo
SpellFireball.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: SpellFireball }
} );
