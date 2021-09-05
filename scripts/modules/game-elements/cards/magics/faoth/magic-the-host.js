// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheHost = function ( config ) {
  // Iniciação de propriedades
  MagicTheHost.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheHost, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheHost );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-host';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheIdol;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'A Hóstia';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'negative';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 24;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 24;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'O usuário desta magia recebe 1 ponto de destino transitivo assim que um ente biótico seu for afastado. Esse efeito também se aplica aos que estiverem afastados quando esta magia for usada.\n\n' +
        'O custo de mana mínimo desta magia diminui em 4 por ente biótico afastado que seu usuário tenha ao iniciar sua canalização, até ser igual a 4.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheHost.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheHost }
} );
