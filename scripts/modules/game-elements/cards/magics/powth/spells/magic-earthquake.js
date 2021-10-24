// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicEarthquake = function ( config ) {
  // Iniciação de propriedades
  MagicEarthquake.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicEarthquake, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicEarthquake );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-earthquake';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Terremoto';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'E eis que um terremoto irrompeu no campo de batalha. Por um longo momento, todos precisaram parar de se gladiar para lhe dar a devida atenção, de boa vontade ou não.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 5;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana para sustentação
      currentManaCost.toSustain = 3;

      /// Custo de mana máximo para uso da magia
      currentManaCost.maxUsage = 12;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentManaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 6;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 6;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Durante o uso desta magia, todos os entes físicos no campo que não estejam levitados se tornam indefesos.\n\n' +
        'Esta magia disputa com qualquer magia igual.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicEarthquake.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicEarthquake }
} );
