// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicStoneskin = function ( config ) {
  // Iniciação de propriedades
  MagicStoneskin.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicStoneskin, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicStoneskin );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-stoneskin';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Pele Rochosa';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Aos poucos, sua pele adquiriu uma coloração cinza abaresco, e uma textura granulada. Ao fim da transformação, seu corpo mais parecia uma escultura de granito.';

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
        'Sendo menores, alvo muda as resistências naturais para: 4 contra concussão; 8 contra perfuração; 5 contra corte; 3 contra fogo.\n\n' +
        'Em adição: sua agilidade se reduz pela metade, arredondada para cima; ao invés de se incendiar, danos de fogo que sofrer são aplicados de imediato.\n\n' +
        'Esta magia disputa com "Pele Cascosa" e "Pele Ferrosa".';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicStoneskin.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicStoneskin }
} );
