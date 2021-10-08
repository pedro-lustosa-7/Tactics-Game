// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAstralProjection = function ( config ) {
  // Iniciação de propriedades
  MagicAstralProjection.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAstralProjection, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAstralProjection );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-astral-projection';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Projeção Astral';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Quando não mais presa à carne, os limites do que a consciência pode fazer são delineados por sua energia e imaginação.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'uncommon';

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
      currentFlowCost.toSustain = 10;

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
        'Alvo deve ser o dono.\n\n' +
        'Ao ser sustentada, esta magia é desusada, e dono: é repreparado; torna-se projetado até o fim do combate atual.\n\n' +
        'Enquanto projetado, dono é considerado inativo para o que concernir a suas fichas dependentes.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicAstralProjection.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicAstralProjection }
} );
