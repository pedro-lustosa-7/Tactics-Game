// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellAstralProjection = function ( config = {} ) {
  // Iniciação de propriedades
  SpellAstralProjection.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellAstralProjection.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Voth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellAstralProjection );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-astral-projection';

    /// Indica se magia deve ser vinculada ao alvo
    spell.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.PhysicalBeing;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 10;
  }

  // Ordem inicial das variações desta carta na grade
  SpellAstralProjection.gridOrder = m.data.cards.spells.push( SpellAstralProjection );
}

/// Propriedades do protótipo
SpellAstralProjection.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: SpellAstralProjection }
} );
