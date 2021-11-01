// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicShrinkage = function ( config ) {
  // Iniciação de propriedades
  MagicShrinkage.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicShrinkage, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicShrinkage );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-shrinkage';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicGrowth;

      /// Indica se magia tem custo de persistência dinâmico
      magic.isDynamicPersistence = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Encolhimento';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Encolhido para o tamanho de uma criança, aquele guerreiro não representava mais uma grande ameaça.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.BioticBeing;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Polaridade
      typeset.polarity = 'negative';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R3';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 20;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'O tamanho de alvo deve ser maior do que pequeno.\n\n' +
        'Alvo e seus vinculados mudam o tamanho para o imediatamente menor ao atual. Em adição, a vida de alvo, quando maior que esta, é ajustada para 50% – arredondado para cima – de sua base.\n\n' +
        'Esta magia pode persistir por até 4 turnos, e seu custo de mana mínimo aumenta em 1 para cada vinculado de alvo com tamanho.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicShrinkage.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicShrinkage }
} );
