// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicScavenge = function ( config = {} ) {
  // Iniciação de propriedades
  MagicScavenge.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicScavenge.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicScavenge );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-scavenge';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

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
  MagicScavenge.gridOrder = m.data.cards.magics.push( MagicScavenge );
}

/// Propriedades do protótipo
MagicScavenge.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicScavenge }
} );
