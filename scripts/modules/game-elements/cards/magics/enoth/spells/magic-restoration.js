// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicRestoration = function ( config ) {
  // Iniciação de propriedades
  MagicRestoration.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicRestoration, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicRestoration );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-restoration';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicRuination;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Restauração';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Se com mana suficiente, um enothe é a panaceia para tudo que foi danificado.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Equipment;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'positive';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 5;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser um equipamento teu afastado.\n\n' +
        'Suspende alvo.\n\n' +
        'O custo de mana desta magia é igual à equipagem de alvo – enquanto convertida em 0 para apetrecho, 1 para arma e 2 para traje – somada a seu tamanho – enquanto convertido em 1 para pequeno, 2 para médio e 3 para grande.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicRestoration.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicRestoration }
} );
