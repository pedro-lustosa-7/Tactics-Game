// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheGenie = function ( config ) {
  // Iniciação de propriedades
  MagicTheGenie.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheGenie, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheGenie );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-genie';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheVoid;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Gênio';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Para que limitar teus desejos quando podes desejar mais desejos.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Polaridade
      typeset.polarity = 'positive';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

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
        'Em pré-combates, podes ilimitadamente usar 1 ponto de destino incontestável para suspender 1 magia tua afastada.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por magia que uses – repetidamente ou não –, até ser igual a 5.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheGenie.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheGenie }
} );
