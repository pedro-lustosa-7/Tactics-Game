// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicCosmoenergy = function ( config ) {
  // Iniciação de propriedades
  MagicCosmoenergy.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicCosmoenergy, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicCosmoenergy );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-cosmoenergy';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicPhysicalTakeover;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Cosmoenergia';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Os que se alinham com as vibrações do universo são sempre saciados por sua energia.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.AstralBeing;

      /// Raridade
      typeset.rarity = 'rare';

      /// Polaridade
      typeset.polarity = 'positive';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 0;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 1;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 0;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve: ser o dono; estar projetado; ter polaridade positiva em Voth.\n\n' +
        'Ao ser [usada/sustentada], alvo ganha 4 pontos de energia.\n\n' +
        'Esta magia é uma ação parcial. Em adição, ela é desusada ao prover uma energia total igual ao mana base de Voth de dono.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicCosmoenergy.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicCosmoenergy }
} );
