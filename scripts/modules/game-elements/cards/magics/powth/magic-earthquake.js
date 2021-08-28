// Módulos
import * as m from '../../../../../modules.js';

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
      content.epigraph = '?';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 5;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 1;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana para sustentação
      currentManaCost.toSustain = 2;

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
        'Ao ser usada, todos os entes físicos no campo que não flutuem se tornam indefesos durante o segmento atual.\n\n' +
        'Cada sustentação estende o tempo de uso desta magia por 1 segmento.';
    }
  }
} );

/// Propriedades do protótipo
MagicEarthquake.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicEarthquake }
} );
