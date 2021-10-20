// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheFeast = function ( config ) {
  // Iniciação de propriedades
  MagicTheFeast.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheFeast, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheFeast );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-feast';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheBeast;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Festim';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'A fortuna sorri para nós, e nos abarrota de fartura. Aproveitemos todo meu vinho, pois hoje ele não há de acabar.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'common';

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
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 14;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 14;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Em paradas de destino, podes usar 1 ponto de destino adicional para negar uma contestação, em resposta a ela.\n\n' +
        'Porém, caso o oponente esteja com uma magia igual em uso, ele pode, então, recontestar a parada, via outro ponto de destino.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por parada de destino contestável resolvida em teu favor, até ser igual a 2.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheFeast.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheFeast }
} );
