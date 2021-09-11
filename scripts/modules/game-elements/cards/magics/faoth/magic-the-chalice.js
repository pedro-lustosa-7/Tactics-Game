// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheChalice = function ( config ) {
  // Iniciação de propriedades
  MagicTheChalice.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheChalice, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheChalice );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-chalice';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Cálice';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Deste cálice transborda mana divino; seus bebedores serão abençoados em suas mais primorosas magias.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 5;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 25;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 25;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Recebes 1 ponto de destino intransitivo a cada 3 pontos de mana tributados por uma mesma canalização ou sustentação, enquanto computados ao fim da ação originadora.\n\n' +
        'O custo de mana mínimo desta magia diminui em 1 a cada 2 pontos de mana tributados por uma mesma canalização ou sustentação, até ser igual a 5.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheChalice.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheChalice }
} );
