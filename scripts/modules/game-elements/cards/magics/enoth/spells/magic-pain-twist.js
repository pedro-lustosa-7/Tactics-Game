// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicPainTwist = function ( config ) {
  // Iniciação de propriedades
  MagicPainTwist.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicPainTwist, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicPainTwist );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-pain-twist';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Dor Dirigida';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Em combates, é comum que alguns enothes ladeiem escravos e prisioneiros de guerra, a fim de os usarem como recipientes para ferimentos dos combatentes na vanguarda.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.BioticBeing;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 2;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 2;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Dono escolhe 2 alvos distintos.\n\n' +
        'O primeiro alvo transfere metade – arredondada para baixo – do dano de vida que até então sofreu no combate atual para o segundo, que é afastado caso tal dano exceda sua vida atual.\n\n' +
        'Podes usar 1 ponto de destino contestável para que, ao invés de pela metade, esse dano seja transferido integralmente.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicPainTwist.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicPainTwist }
} );
