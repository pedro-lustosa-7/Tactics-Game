// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFireRing = function ( config ) {
  // Iniciação de propriedades
  MagicFireRing.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicFireRing, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFireRing );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-fire-ring';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Anel Ígneo';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Labaredas de fogo avultaram em torno de mim, e frearam os goblines. Recebi as chamas com hospitalidade, pois elas dissuadiram aquela corja de me atacar.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 6;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana para sustentação
      currentManaCost.toSustain = 1;

      /// Custo de mana máximo para uso da magia
      currentManaCost.maxUsage = 2;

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
        'Desabilita as ações: “engajar” e “atacar”, entre alvo e entes físicos; "desengajar" e "recuar", para alvo.\n\n' +
        'À exceção de para ataques distantes, entes sem vontade ou com resistência contra fogo ainda podem realizar essas ações, após sofrerem, ao acionar a primeira, 1 ataque de 4 pontos e 4 pontos de dano de fogo. Em adição, se esse acionante for alvo, esta magia é desusada.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicFireRing.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicFireRing }
} );
