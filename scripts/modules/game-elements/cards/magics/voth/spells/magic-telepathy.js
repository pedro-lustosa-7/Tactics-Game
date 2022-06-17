// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTelepathy = function ( config = {} ) {
  // Iniciação de propriedades
  MagicTelepathy.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicTelepathy.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTelepathy );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-telepathy';

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Telepatia';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O pensamento de outrem chega até mim como uma forte intuição, para qual concebo um significado.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Being;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R4';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 5;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para sustentação
    currentManaCost.toSustain = 1;

    /// Custo de mana máximo por uso da magia
    currentManaCost.maxUsage = 4;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentManaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 1;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Esta magia não surte efeito enquanto a vontade de alvo for maior que a de dono.\n\n' +
      'Durante o uso desta magia, toda nova ação proativa de alvo apenas é iniciada 2 segmentos após ser declarada.\n\n' +
      'Se dono estiver projetado, canalizar esta magia é uma ação livre, com alcance G1.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicTelepathy.gridOrder = m.data.cards.magics.push( MagicTelepathy );
}

/// Propriedades do protótipo
MagicTelepathy.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicTelepathy }
} );
