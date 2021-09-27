// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAbyssalEvocation = function ( config ) {
  // Iniciação de propriedades
  MagicAbyssalEvocation.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAbyssalEvocation, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAbyssalEvocation );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-abyssal-evocation';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicCelestialAppeal;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Evocação Abissal';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'uncommon';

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
      currentManaCostToChannel.min = 8;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 8;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Em remobilizações, teus canalizadores com ao menos 2 níveis negativos em Voth ganham a opção "demônio" na ação "conjurar".\n\n' +
        'Cada canalizador habilitado pode escolher essa opção apenas 1 vez por remobilização.\n\n' +
        'Essa opção se torna desabilitada a um canalizador enquanto ele for o convocante de 1 demônio ativo por 2 níveis de Voth.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicAbyssalEvocation.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicAbyssalEvocation }
} );
