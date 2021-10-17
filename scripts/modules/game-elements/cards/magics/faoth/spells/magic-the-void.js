// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheVoid = function ( config ) {
  // Iniciação de propriedades
  MagicTheVoid.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheVoid, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheVoid );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-void';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheGenie;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Vazio';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'No vazio há apenas o que nunca existiu. Lá o pensamento não chega; nenhuma resposta vem.';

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
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 25;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 25;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'O oponente deve usar 1 ponto de destino incontestável como custo adicional para acionar "canalizar". Esse ponto é recuperado caso sua canalização seja interrompida.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por magia que o oponente use – repetidamente ou não –, até ser igual a 5.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheVoid.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheVoid }
} );
