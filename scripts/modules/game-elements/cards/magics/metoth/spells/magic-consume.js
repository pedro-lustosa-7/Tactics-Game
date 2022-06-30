// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicConsume = function ( config = {} ) {
  // Iniciação de propriedades
  MagicConsume.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicConsume.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicConsume );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-consume';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.AstralBeing;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R1';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 1;
  }

  // Ordem inicial das variações desta carta na grade
  MagicConsume.gridOrder = m.data.cards.magics.push( MagicConsume );
}

/// Propriedades do protótipo
MagicConsume.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicConsume }
} );
