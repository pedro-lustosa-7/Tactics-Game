// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAstralProjection = function ( config = {} ) {
  // Iniciação de propriedades
  MagicAstralProjection.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicAstralProjection.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAstralProjection );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-astral-projection';

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Projeção Astral';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Quando não mais presa à carne, os limites do que a consciência pode fazer são delineados apenas por sua energia e imaginação.';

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

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser dono.\n\n' +
      'Ao ser sustentada, esta magia é desusada, e dono se torna repreparado e projetado.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicAstralProjection.gridOrder = m.data.cards.magics.push( MagicAstralProjection );
}

/// Propriedades do protótipo
MagicAstralProjection.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicAstralProjection }
} );
