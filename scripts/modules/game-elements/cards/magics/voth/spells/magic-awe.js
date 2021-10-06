// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAwe = function ( config ) {
  // Iniciação de propriedades
  MagicAwe.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAwe, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAwe );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-awe';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicFear;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Admiração';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Vothes podem infundir a até o mais torpe dos goblines uma forte aura de sublimidade, de modo a torná-los tão admiráveis que os machucar é concebível apenas à mais obstinada das mentes.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'positive';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 5;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo não deve ter o máximo de marcadores de admirável.\n\n' +
        'Ao ser usada e em pré-combates, alvo ganha 2 marcadores de admirável por potência atual desta magia, ajustados com ela.\n\n' +
        'A potência desta magia se reduz em 1 por turno. Em adição, se dono estiver projetado, ela é uma ação parcial, com alcance G1.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicAwe.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicAwe }
} );
