// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicGrowth = function ( config ) {
  // Iniciação de propriedades
  MagicGrowth.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicGrowth, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicGrowth );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-growth';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicShrinkage;

      /// Indica se magia tem custo de persistência dinâmico
      magic.isDynamicPersistence = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Crescimento';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Antigamente, era comum que gladiadores enfrentassem na arena ursos atrozes. Esses eram ursos com tamanho magicamente aumentado; sobre quatro patas, sua altura equivalia a de 2 humanos adultos.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.BioticBeing;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Polaridade
      typeset.polarity = 'positive';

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
        'O tamanho de alvo deve ser menor do que grande.\n\n' +
        'Alvo e seus vinculados mudam o tamanho para o imediatamente maior ao atual. Em adição, a vida de alvo pode estar até 50% – arredondado para cima – acima da base, e aumenta nesse valor.\n\n' +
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
MagicGrowth.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicGrowth }
} );
