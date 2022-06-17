// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicRage = function ( config = {} ) {
  // Iniciação de propriedades
  MagicRage.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicRage.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicRage );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-rage';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicBravery;

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Fúria';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Amor e piedade não fazem nenhum bem quando teu objetivo é eliminar o inimigo. Se teu corpo não estiver borbulhando de vontade de o aniquilar, estás trabalhando de modo aquém ao ideal.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.BioticBeing;

    /// Disponibilidade
    typeset.availability = 3;

    /// Polaridade
    typeset.polarity = 'negative';

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 1;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 1;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para sustentação
    currentManaCost.toSustain = 1;

    /// Custo de mana máximo por uso da magia
    currentManaCost.maxUsage = 5;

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
      'Alvo não deve ter o máximo de marcadores de enfurecido, e esta magia é desusada tão logo isso ocorra.\n\n' +
      'Ao ser [usada/sustentada], alvo ganha 1 marcador de enfurecido.\n\n' +
      'Se dono estiver projetado, canalizar esta magia é uma ação livre, com alcance G1.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicRage.gridOrder = m.data.cards.magics.push( MagicRage );
}

/// Propriedades do protótipo
MagicRage.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicRage }
} );
