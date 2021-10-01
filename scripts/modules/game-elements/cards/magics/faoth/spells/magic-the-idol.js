// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheIdol = function ( config ) {
  // Iniciação de propriedades
  MagicTheIdol.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheIdol, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheIdol );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-idol';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheHost;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Ídolo';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Quem não pode adorar um criador diretamente encontra uma mediação em suas obras.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Equipment;

      /// Raridade
      typeset.rarity = 'common';

      /// Polaridade
      typeset.polarity = 'positive';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 9;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 9;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma relíquia tua.\n\n' +
        'Em pré-combates, ganhas 1 ponto de destino intransitivo se alvo estiver suspenso.\n\n' +
        'O custo de mana mínimo desta magia diminui em 3 por combate durante o que alvo esteve sempre suspenso, até ser igual a 3.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheIdol.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheIdol }
} );
