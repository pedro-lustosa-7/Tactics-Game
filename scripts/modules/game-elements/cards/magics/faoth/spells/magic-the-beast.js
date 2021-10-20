// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheBeast = function ( config ) {
  // Iniciação de propriedades
  MagicTheBeast.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheBeast, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheBeast );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-beast';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheFeast;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'A Fera';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Há uma fera à espreita, no escuro. Ninguém nunca quer a encontrar, mas otimismo é inútil: ela está sempre faminta.';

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
      currentStats.range = 'G0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 14;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 14;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Em pós-combates, escolhes 1 ente suspenso do oponente, que é então afastado caso ele não use 1 ponto de destino contestável.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por ente do oponente que esteja atualmente suspenso, até ser igual a 2.\n\n' +
        'A canalização desta magia é impedida caso em seu decorrer seu custo de mana mínimo ultrapasse o mana a ser tributado.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheBeast.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheBeast }
} );
