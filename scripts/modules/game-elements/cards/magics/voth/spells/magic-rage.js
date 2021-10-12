// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicRage = function ( config ) {
  // Iniciação de propriedades
  MagicRage.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicRage, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicRage );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-rage';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicBravery;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Fúria';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Amor e piedade não fazem nenhum bem quando teu objetivo é eliminar o inimigo. Se teu corpo não estiver borbulhando de vontade de o trucidar, estás trabalhando de modo aquém ao ideal.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'common';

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
      currentFlowCost.toChannel = 0;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 1;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana para sustentação
      currentManaCost.toSustain = 1;

      /// Custo de mana máximo para uso da magia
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
        'Alvo deve ter vontade e não ter o máximo de marcadores de enfurecido. Esta magia é desusada tão logo o último ocorra.\n\n' +
        'Ao ser [usada/sustentada], alvo ganha 1 marcador de enfurecido.\n\n' +
        'Se dono estiver projetado, esta magia é uma ação livre, com alcance G1.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicRage.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicRage }
} );
