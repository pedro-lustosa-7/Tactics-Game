// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAkashicBorrowing = function ( config ) {
  // Iniciação de propriedades
  MagicAkashicBorrowing.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAkashicBorrowing, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAkashicBorrowing );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-akashic-borrowing';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Empréstimo Akáshico';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'É dito que, nos ermos do astral, uma biblioteca armazena a história de cada partícula do universo. A cada visita, é possível vivenciar um pouco do passado e futuro, e alugar parte das experiências.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 5;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 0;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Dono deve estar projetado.\n\n' +
        'Dono escolhe e canaliza qualquer magia alheia da qual atualmente atenda aos requisitos de canalização.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicAkashicBorrowing.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicAkashicBorrowing }
} );
