// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicHypergravity = function ( config ) {
  // Iniciação de propriedades
  MagicHypergravity.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicHypergravity, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicHypergravity );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-hypergravity';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Hipergravidade';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Senti uma forte pressão contra meu corpo, e cada novo passo passou a demandar mais esforço. Ao meu redor, muitos colegas de armaduras, com dificuldade para se manterem de pé, achoavam-se.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 5;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 10;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 10;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Para todos no campo: remove estado "levitado", e previne sua aquisição; quando acima deste valor, ajusta agilidade atual para 3; dobra a pontuação de peso de equipamentos.\n\n' +
        'Ante contagens de peso ajustadas acima da máxima, suspende equipamentos – se embutidos, retornando-os em seu desuso – sob esta precedência: externo, embutido; pesado, médio; apetrecho, arma, traje. Esta magia disputa com "Hipogravidade".';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicHypergravity.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicHypergravity }
} );
