// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAuspiciousWinds = function ( config ) {
  // Iniciação de propriedades
  MagicAuspiciousWinds.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAuspiciousWinds, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAuspiciousWinds );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-auspicious-winds';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Ventos Auspiciosos';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'O vento em si marcha conosco em direção à batalha, e impulsiona nossas tropas e flechas para a vitória.';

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
      currentFlowCost.toChannel = 1;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana para sustentação
      currentManaCost.toSustain = 1;

      /// Custo de mana máximo para uso da magia
      currentManaCost.maxUsage = 6;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentManaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 3;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 3;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Durante o uso desta magia: o alcance dos ataques "disparar" do jogador que a usar é aumentado em 1, até R5; o outro jogador não pode atacar com "disparar" e "arremessar".\n\n' +
        'Caso esta magia seja sustentada até seu custo máximo de mana, ao ser desusada afasta cartas "Miasma" em uso do outro jogador, se aplicável.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicAuspiciousWinds.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicAuspiciousWinds }
} );
