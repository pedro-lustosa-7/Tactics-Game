// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFlamingDarts = function ( config ) {
  // Iniciação de propriedades
  MagicFlamingDarts.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicFlamingDarts, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFlamingDarts );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-flaming-darts';

      /// Indica se magia é disparada
      magic.isShot = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Dardos Flamejantes';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Projéteis feitos de puro fogo desceram contra o soldado, e chamuscaram seu corpo. Ele não conseguiu apagar as chamas antes que um inimigo aproveitasse a distração para o lancear fatalmente.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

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
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 4;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Para cada mana tributado, gera 1 ataque de 1 ponto e 3 pontos de dano de fogo.\n\n' +
        'Dono, então, dispara cada ataque contra um alvo, que pode ser ilimitadamente escolhido.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicFlamingDarts.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicFlamingDarts }
} );
