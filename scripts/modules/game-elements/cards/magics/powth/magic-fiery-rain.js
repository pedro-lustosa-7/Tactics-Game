// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFieryRain = function ( config ) {
  // Iniciação de propriedades
  MagicFieryRain.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicFieryRain, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFieryRain );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-fiery-rain';

      /// Indica se magia é disparada
      magic.isShot = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Chuva Incandescente';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Nuvens do inferno se assomaram ao campo de batalha, e despejaram sobre todos gotas de fogo. Um incêndio de corpos se formou, o qual nenhum dos gritos pôde abafar. E então, não sobrou ninguém.';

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

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentManaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 10;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 10;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Ao ser usada, 1 ataque de 3 pontos e 2 pontos de dano de fogo é disparado contra todos os entes físicos no campo por 5 segmentos.\n\n' +
        'Cada sustentação estende o efeito desta magia por 1 segmento.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicFieryRain.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicFieryRain }
} );
