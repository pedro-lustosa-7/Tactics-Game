// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicRegeneration = function ( config ) {
  // Iniciação de propriedades
  MagicRegeneration.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicRegeneration, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicRegeneration );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-regeneration';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicDecay;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Regeneração';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Provido de capacidade regenerativa por sua xamã, o orque sabia que os ferimentos lhe infligidos na batalha apenas o deixariam mais determinado a lutar.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.BioticBeing;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'positive';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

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
        'Em pós-combates, alvo restaura um percentual – arredondado para cima – de sua vida base, que é igual ao menor valor entre 100% e 15% mais seus pontos de vigor base vezes, então, a potência atual desta magia.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicRegeneration.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicRegeneration }
} );
