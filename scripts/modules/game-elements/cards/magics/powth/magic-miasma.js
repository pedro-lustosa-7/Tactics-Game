// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicMiasma = function ( config ) {
  // Iniciação de propriedades
  MagicMiasma.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicMiasma, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicMiasma );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-miasma';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Miasma';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Alguns o descrevem como exalando um leve cheiro pútrido, mas a maioria apenas nota que há algo de errado com o ar que respira quando é tarde demais.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R4';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 2;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 8;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Em períodos do combate, ao fim de cada 3 segmentos durante os que entes físicos estiverem em alvo, reduz em 1 o vigor destes.\n\n' +
        'Ao fim de períodos do combate, o jogador que usar esta magia pode pagar 1 ponto de destino contestável para afastar os que, no período corrente, estiveram em alvo por 15 segmentos ou mais.\n\n' +
        'A potência desta magia se reduz em 2 por turno.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicMiasma.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicMiasma }
} );
