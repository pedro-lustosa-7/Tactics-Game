// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellTheEnd = function ( config = {} ) {
  // Iniciação de propriedades
  SpellTheEnd.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellTheEnd.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Faoth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellTheEnd );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-the-end';

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 5;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 40;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 40;
  }

  // Ordem inicial das variações desta carta na grade
  SpellTheEnd.gridOrder = m.data.cards.spells.push( SpellTheEnd );
}

/// Propriedades do protótipo
SpellTheEnd.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: SpellTheEnd }
} );
