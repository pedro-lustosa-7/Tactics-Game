// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellScavenge = function ( config = {} ) {
  // Iniciação de propriedades
  SpellScavenge.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellScavenge.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Metoth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellScavenge );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-scavenge';

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 2;
  }

  // Ordem inicial das variações desta carta na grade
  SpellScavenge.gridOrder = m.data.cards.spells.push( SpellScavenge );
}

/// Propriedades do protótipo
SpellScavenge.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: SpellScavenge }
} );
