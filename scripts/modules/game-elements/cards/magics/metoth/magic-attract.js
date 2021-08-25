// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAttract = function ( config ) {
  // Iniciação de propriedades
  MagicAttract.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAttract, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAttract );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-attract';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Atrair';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Na natureza, o mana livre se concentra em poucos locais, magicamente mais atrativos. Metothês comumente podem reproduzir tal fenômeno, de modo a deixar lugares com uma atração mágica irresistível.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 2;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 10;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Havendo alcance, todo disparo mágico a mirar um alvo adjacente ao desta magia o altera para este ou, não sendo casa, é negado.\n\n' +
        'Em adição, todo mana em casas adjacentes ao alvo desta magia é transferido para ele, e lá permanece após o fim da magia.\n\n' +
        'Esta magia persiste por n turnos, sendo n sua potência base dividida por 2 e arredondada para baixo.';
    }
  }
} );

/// Propriedades do protótipo
MagicAttract.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicAttract }
} );
