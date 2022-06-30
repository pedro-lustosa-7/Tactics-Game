// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicEarthquake = function ( config = {} ) {
  // Iniciação de propriedades
  MagicEarthquake.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicEarthquake.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Powth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicEarthquake );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-earthquake';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 5;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para sustentação
    currentManaCost.toSustain = 3;

    /// Custo de mana máximo por uso da magia
    currentManaCost.maxUsage = 12;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentManaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 6;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 6;
  }

  // Ordem inicial das variações desta carta na grade
  MagicEarthquake.gridOrder = m.data.cards.magics.push( MagicEarthquake );
}

/// Propriedades do protótipo
MagicEarthquake.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicEarthquake }
} );
