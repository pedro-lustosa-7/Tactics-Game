// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicThePlot = function ( config ) {
  // Iniciação de propriedades
  MagicThePlot.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicThePlot, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicThePlot );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-plot';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Enredo';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Personagens fictícios são sujeitos aos eventos de um narrador; personagens reais são sujeitos aos eventos de um canalizador.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'rare';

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
      currentManaCostToChannel.min = 30;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 30;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'A potência atual desta magia substitui a potência atual de todas suas magias permanentes, de modo também retroativo.\n\n' +
        'O custo de mana mínimo desta magia diminui em 5 por magia permanente atualmente em uso por você, até ser igual a 5.\n\n' +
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
MagicThePlot.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicThePlot }
} );
