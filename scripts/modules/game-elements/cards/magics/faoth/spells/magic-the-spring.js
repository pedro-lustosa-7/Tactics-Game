// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheSpring = function ( config ) {
  // Iniciação de propriedades
  MagicTheSpring.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheSpring, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheSpring );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-spring';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheWinter;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'A Primavera';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Um tempo é bom quando o passamos com sorrisos e satisfação.';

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
      currentManaCostToChannel.min = 18;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 18;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Em pré-combates, ganhas 2 pontos de destino intransitivos.\n\n' +
        'Esta magia disputa com "O Inverno", enquanto em uso pelo oponente.\n\n' +
        'O custo de mana mínimo desta magia diminui em 3 por ponto de destino que uses no combate atual, até ser igual a 3.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheSpring.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheSpring }
} );
