// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicSanctuary = function ( config ) {
  // Iniciação de propriedades
  MagicSanctuary.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicSanctuary, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicSanctuary );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-sanctuary';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicAbiosphere;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Santuário';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Enquanto estivermos neste forte, nossas feridas serão curadas pela energia mágica que nosso canalizador projetou.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'rare';

      /// Polaridade
      typeset.polarity = 'positive';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 5;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 12;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 12;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Em pré-combates, entes bióticos em tua grade restauram 25 pontos de vida.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicSanctuary.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicSanctuary }
} );
