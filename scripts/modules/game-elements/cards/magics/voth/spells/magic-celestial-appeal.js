// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicCelestialAppeal = function ( config ) {
  // Iniciação de propriedades
  MagicCelestialAppeal.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicCelestialAppeal, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicCelestialAppeal );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-celestial-appeal';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicAbyssalEvocation;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Apelo Celestial';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Muitos rogam por amparo celestial, mas apenas são atendidos os cuja causa é justa, e o poder mágico, notável.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'uncommon';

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
        'Dono deve ter polaridade positiva em Voth.\n\n' +
        'Em remobilizações, teus canalizadores com ao menos 3 níveis positivos em Voth ganham a opção "anjo" na ação "conjurar", que é desabilitada a um canalizador enquanto ele tiver 1 anjo ativo.\n\n' +
        'Esta magia não é usável enquanto tiveres [fichas/magias] negativas ativas, e é afastada se ativares uma enquanto em uso.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicCelestialAppeal.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicCelestialAppeal }
} );
