// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFissure = function ( config ) {
  // Iniciação de propriedades
  MagicFissure.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicFissure, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFissure );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-fissure';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Fissura';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Onde até pouco o solo era liso e hirto, uma rachadura de grandes proporções o engoliu, e o sepultou nas profundezas da terra.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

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
      currentManaCostToChannel.min = 5;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 5;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Esta magia não surte efeito caso alvo esteja levitado.\n\n' +
        'Alvo usa 2 pontos de agilidade. Se não puder o fazer, é afastado.\n\n' +
        'Podes usar 1 ponto de destino contestável para, ao invés disso, afastar alvo caso ele esteja esgotado.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicFissure.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicFissure }
} );
