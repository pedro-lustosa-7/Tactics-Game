// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheHoard = function ( config ) {
  // Iniciação de propriedades
  MagicTheHoard.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheHoard, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheHoard );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-hoard';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'A Riqueza';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'common';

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
      currentManaCostToChannel.min = 20;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 20;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Converte para transitivos pontos de destino intransitivos do usuário desta magia, de modo também retroativo.\n\n' +
        'Se desusada, pontos já convertidos continuam como transitivos.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por ponto de destino atual de seu usuário, até ser igual a 2. Sua canalização é impedida caso esse custo ultrapasse o que lhe foi definido.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheHoard.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheHoard }
} );
