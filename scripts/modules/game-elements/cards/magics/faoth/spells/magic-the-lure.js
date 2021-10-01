// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheLure = function ( config ) {
  // Iniciação de propriedades
  MagicTheLure.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheLure, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheLure );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-lure';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheTruce;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Engodo';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Os que se apressam em sua investida são os mais suscetíveis a tropeçarem de encontro ao inimigo.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'unique';

      /// Polaridade
      typeset.polarity = 'negative';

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
        'Suspende teus entes e equipamentos afastados durante os últimos 5 segmentos do combate atual – restaurando suas estatísticas para o valor base – e reativa tuas magias afastadas durante esse período. ' +
        'Após ser usada, esta magia é findada, e seu uso é desabilitado para o oponente durante os próximos 5 segmentos.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por ente de baralho ativo que o oponente tenha a mais que ti, até ser igual a 2.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheLure.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheLure }
} );
