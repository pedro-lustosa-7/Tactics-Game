// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTelepathy = function ( config ) {
  // Iniciação de propriedades
  MagicTelepathy.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTelepathy, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTelepathy );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-telepathy';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Telepatia';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'O pensamento de outrem chega até mim como uma forte intuição, para qual imagino um significado.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Being;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R4';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 1;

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
        'Alvo deve estar disponível ou despreparado, e se sua vontade for maior que o dobro da potência desta magia, ela não surte efeito.\n\n' +
        'Alvo mostra 1 curso de ações – com seus alvos – lhe exequível, que então se torna o único acionável por ele enquanto o puder ser.\n\n' +
        'Se dono estiver projetado, esta magia é uma ação livre, com alcance G1.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTelepathy.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicTelepathy }
} );
