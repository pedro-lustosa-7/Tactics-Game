// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAkashicBorrowing = function ( config = {} ) {
  // Iniciação de propriedades
  MagicAkashicBorrowing.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicAkashicBorrowing.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAkashicBorrowing );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-akashic-borrowing';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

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
  }

  // Ordem inicial das variações desta carta na grade
  MagicAkashicBorrowing.gridOrder = m.data.cards.magics.push( MagicAkashicBorrowing );
}

/// Propriedades do protótipo
MagicAkashicBorrowing.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicAkashicBorrowing }
} );
