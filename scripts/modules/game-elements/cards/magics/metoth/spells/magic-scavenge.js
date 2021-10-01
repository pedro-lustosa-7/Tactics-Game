// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicScavenge = function ( config ) {
  // Iniciação de propriedades
  MagicScavenge.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicScavenge, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicScavenge );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-scavenge';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Reciclar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Magias interrompidas imperfeitamente deixam resíduos mânicos, que podem ser absorvidos por os que souberem como os procurar.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 0;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia tua afastada.\n\n' +
        'Finda alvo, e restaura 4 pontos do mana de Metoth de dono.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicScavenge.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicScavenge }
} );
