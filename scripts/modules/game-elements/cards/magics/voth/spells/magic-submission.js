// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicSubmission = function ( config ) {
  // Iniciação de propriedades
  MagicSubmission.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicSubmission, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicSubmission );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-submission';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicInspiration;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Submissão';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'A maioria, pouco capaz de pensar por si mesma, busca uma vida de subserviência a ideias e desejos alheios. Que, pois, façamos dessas pessoas bom uso, direcionando-as para a causa correta.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'negative';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 1;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana para sustentação
      currentManaCost.toSustain = 2;

      /// Custo de mana máximo para uso da magia
      currentManaCost.maxUsage = 10;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentManaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 2;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 2;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Durante seu uso, alvo, disponível ou despreparado, ocupa-se.\n\n' +
        'Alvo se torna apossado. Esse efeito se aplica apenas a alvos cuja vontade seja 1 mais a quantidade de sustentações desta magia em seu uso atual, e, quando isso ocorrer, esta magia é desusada.\n\n' +
        'Se dono estiver projetado, esta magia é uma ação parcial, com alcance G1.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicSubmission.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicSubmission }
} );
