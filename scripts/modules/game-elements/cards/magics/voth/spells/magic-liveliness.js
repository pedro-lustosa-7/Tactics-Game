// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicLiveliness = function ( config ) {
  // Iniciação de propriedades
  MagicLiveliness.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicLiveliness, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicLiveliness );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-liveliness';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicUnliveliness;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Alento';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'A vivacidade de espírito se reflete em um forte aterramento mental, e em uma disposição para realizar cada ação com presteza.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'positive';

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
      currentFlowCost.toSustain = 2;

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
        'Alvo deve ter vontade e não ter o máximo de marcadores de alentado. Esta magia é desusada tão logo o último ocorra.\n\n' +
        'Ao ser [usada/sustentada], alvo: se existente, perde 1 marcador de desalentado; do contrário, ganha 1 marcador de alentado.\n\n' +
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
MagicLiveliness.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicLiveliness }
} );
