// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheEnd = function ( config ) {
  // Iniciação de propriedades
  MagicTheEnd.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheEnd, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheEnd );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-end';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Fim';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Quando as preces são feitas por um faothê, a vitória chega por meios que o destino foi coagido a trazer.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'unique';

      /// Duração
      typeset.duration = 'immediate';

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
      currentManaCostToChannel.min = 30;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 30;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Encerra a rodada, e define seu vencedor como o jogador que tiver mais pontos de destino no momento de seu uso.\n\n' +
        'Se ambos os jogadores tiverem a mesma quantidade de pontos de destino, a rodada se encerra empatada.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por combate após o primeiro, até ser igual a 2.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheEnd.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheEnd }
} );
