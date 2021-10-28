// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicBarkskin = function ( config ) {
  // Iniciação de propriedades
  MagicBarkskin.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicBarkskin, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicBarkskin );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-barkskin';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Pele Cascosa';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Aos poucos, sua pele adquiriu uma coloração amarronzada, e uma textura rugosa. Ao fim da transformação, ela lembrava a casca de uma árvore.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.BioticBeing;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 4;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Sendo menores, alvo muda as resistências naturais para: 3 contra concussão; 3 contra perfuração; 3 contra corte.\n\n' +
        'Em adição: sua condutividade natural se torna 0; o valor total de danos de fogo que sofrer é dobrado antes de ser aplicado.\n\n' +
        'Esta magia disputa com "Pele Ferrosa" e "Pele Rochosa".';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicBarkskin.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicBarkskin }
} );
