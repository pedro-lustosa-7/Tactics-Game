// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheTruce = function ( config ) {
  // Iniciação de propriedades
  MagicTheTruce.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheTruce, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheTruce );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-truce';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheLure;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'A Trégua';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Deixemos de lado nossas armas e tratemos nossas feridas, para assim voltarmos à guerra com o corpo e a mente descansados.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'unique';

      /// Polaridade
      typeset.polarity = 'positive';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 1;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 12;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 12;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'No pós-combate posterior ao uso, encerra seu turno e: suspende entes e equipamentos ativos; remove fichas; desusa magias não permanentes; restaura estatísticas de cartas não removidas. ' +
        'Então, em ordem lança: uma mobilização; uma alocação; o próximo turno da batalha. Após ser usada, esta magia é findada.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por ente de baralho ativo que tenhas a mais que o oponente, até ser igual a 2.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheTruce.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheTruce }
} );
