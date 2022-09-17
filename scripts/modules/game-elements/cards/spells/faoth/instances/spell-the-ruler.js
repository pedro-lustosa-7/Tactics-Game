// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellTheRuler = function ( config = {} ) {
  // Iniciação de propriedades
  SpellTheRuler.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellTheRuler.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Faoth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellTheRuler );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-the-ruler';

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Humanoid;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G1';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 8;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 8;
  }

  // Ordem inicial das variações desta carta na grade
  SpellTheRuler.gridOrder = m.data.cards.spells.push( SpellTheRuler );
}

/// Propriedades do protótipo
SpellTheRuler.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: SpellTheRuler }
} );
