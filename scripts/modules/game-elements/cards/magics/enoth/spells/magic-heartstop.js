// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicHeartstop = function ( config ) {
  // Iniciação de propriedades
  MagicHeartstop.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicHeartstop, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicHeartstop );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-heartstop';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicBodyCleansing;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Parada Cardíaca';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Após minha infiltração no acampamento, o capitão, pouco tempo depois que o avistei, foi acometido por uma parada cardíaca fatal. Seus subalternos acharam que foi uma morte de causas naturais.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.BioticBeing;;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'negative';

      /// Duração
      typeset.duration = 'immediate';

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
      currentManaCostToChannel.max = 10;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Afasta alvo.\n\n' +
        'O custo de mana desta magia é igual ao dobro do vigor atual de alvo.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicHeartstop.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicHeartstop }
} );
