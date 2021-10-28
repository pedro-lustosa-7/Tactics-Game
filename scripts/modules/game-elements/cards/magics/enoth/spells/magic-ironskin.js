// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicIronskin = function ( config ) {
  // Iniciação de propriedades
  MagicIronskin.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicIronskin, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicIronskin );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-ironskin';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Pele Ferrosa';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Aos poucos, sua pele adquiriu uma coloração cinza prateado, e uma textura lisa. Ao fim da transformação, seu corpo parecia ter sido moldado por uma chapa de ferro.';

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
        'Sendo menores, alvo muda as resistências naturais para: 2 contra concussão; 5 contra perfuração; 8 contra corte.\n\n' +
        'Em adição: sua condutividade natural se torna 3; as resistências contra fogo de seus trajes são reduzidas pela metade, arredondada para baixo.\n\n' +
        'Esta magia disputa com "Pele Cascosa" e "Pele Rochosa".';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicIronskin.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicIronskin }
} );
