// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicWeave = function ( config ) {
  // Iniciação de propriedades
  MagicWeave.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicWeave, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicWeave );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-weave';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Entrelaçar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Laços mágicos entre dois canalizadores costumam ser criados para que eles executem magias de um modo que sozinhos não teriam o mana necessário para o fazer.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 1;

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
        'Ao definir [ganhos/custos] de mana de dono ou de alvo, se ao outro for aplicável até metade do processo, o máximo dessa parcela – arredondada para baixo – lhe será transferido.\n\n' +
        'Para magias a que o efeito é aplicado, seu mana total é o usado por outras mecânicas, como potência ou custo máximo de uso.\n\n' +
        'Esta magia é desusada com [dono/alvo] suspenso ou projetado.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicWeave.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicWeave }
} );
