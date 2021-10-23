// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheChampion = function ( config ) {
  // Iniciação de propriedades
  MagicTheChampion.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheChampion, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheChampion );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-champion';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Campeão';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Foi-lhe dada uma coroa, e ele saiu vencendo, e para vencer.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Humanoid;

      /// Raridade
      typeset.rarity = 'unique';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 2;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 8;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma criatura tua.\n\n' +
        'Se feitos por ou contra alvo, atos para os quais possas usar pontos de destino os usam automática e gratuitamente. Porém, alvo não pode ser suspenso, e sua remoção te derrota.\n\n' +
        'O custo de mana mínimo desta magia aumenta em 2 por combate após o primeiro, até ser igual a seu custo máximo.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheChampion.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheChampion }
} );
