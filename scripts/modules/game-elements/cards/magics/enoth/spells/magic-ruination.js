// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicRuination = function ( config ) {
  // Iniciação de propriedades
  MagicRuination.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicRuination, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicRuination );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-ruination';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicRestoration;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Arruinamento';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Ao modificar a estrutura molecular de objetos – deixando-os, por exemplo, mais quebradiços ou maleáveis –, enothes conseguem facilmente os arruinar.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Equipment;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'negative';

      /// Duração
      typeset.duration = 'immediate';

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
      currentManaCostToChannel.max = 5;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser um equipamento mundano.\n\n' +
        'Afasta alvo.\n\n' +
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
MagicRuination.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicRuination }
} );
