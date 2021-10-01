// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicPrick = function ( config ) {
  // Iniciação de propriedades
  MagicPrick.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicPrick, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicPrick );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-prick';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Espetar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Embora normalmente isto seja apenas uma forma impertinente de chamar a atenção, uma agulhada mental costuma bastar para quebrar a concentração requerida para canalizações.';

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
      currentManaCostToChannel.max = 1;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve estar ocupado com "canalizar" ou "sustentar".\n\n' +
        'Interrompe a ação de alvo.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicPrick.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicPrick }
} );
