// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAttract = function ( config ) {
  // Iniciação de propriedades
  MagicAttract.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAttract, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAttract );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-attract';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Atrair';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Na natureza, o mana livre se concentra em poucos locais, magicamente mais atrativos. Metothes comumente podem reproduzir tal fenômeno, de modo a deixar lugares com uma atração mágica irresistível.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 2;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 8;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Havendo alcance, todo disparo mágico cuja potência atual não seja maior que o dobro da desta magia e contra um alvo que [seja/esteja em] uma casa adjacente à mirada por esta magia: altera seu alvo para o desta magia, se ele for uma casa; é negado, do contrário.\n\n' +
        'Em adição, todo mana em casas adjacentes a alvo é transferido para ele, e permanece lá após esta magia ser desusada.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicAttract.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicAttract }
} );
