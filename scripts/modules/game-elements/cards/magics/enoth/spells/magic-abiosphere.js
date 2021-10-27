// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAbiosphere = function ( config ) {
  // Iniciação de propriedades
  MagicAbiosphere.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAbiosphere, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAbiosphere );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-abiosphere';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicSanctuary;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Abiosfera';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Aos poucos, a energia de todos naquele acantonamento foi sendo sugada. Os que não saíram a tempo encontraram lá seu leito de morte, já adoecidos demais para se importarem.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'rare';

      /// Polaridade
      typeset.polarity = 'negative';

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
        'Em pré-combates, entes bióticos na grade do oponente ganham 1 marcador de enfermo por turno decorrido desde a ativação desta magia, até o limite desses marcadores.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicAbiosphere.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicAbiosphere }
} );
