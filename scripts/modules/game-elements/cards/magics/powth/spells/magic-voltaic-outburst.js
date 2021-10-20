// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicVoltaicOutburst = function ( config ) {
  // Iniciação de propriedades
  MagicVoltaicOutburst.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicVoltaicOutburst, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicVoltaicOutburst );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-voltaic-outburst';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Erupção Voltaica';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Uma corrente elétrica ganhou força circulando por minha armadura, até subitamente se projetar para meus agressores, através de raios distintos.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 1;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana para sustentação
      currentManaCost.toSustain = 1;

      /// Custo de mana máximo para uso da magia
      currentManaCost.maxUsage = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentManaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 1;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve compartilhar sua casa com ao menos 1 ocupante, e ambos devem ter condutividade.\n\n' +
        'Ao ser usada, gera 1 ataque de 10 pontos e 1 ponto de dano de choque. Cada sustentação adiciona ao ataque 1 ponto de dano.\n\n' +
        'Ao ser desusada, se esta magia foi completada seu ataque mira alvo e todos em sua casa com a maior condutividade.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicVoltaicOutburst.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicVoltaicOutburst }
} );
