// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicThunderStrike = function ( config ) {
  // Iniciação de propriedades
  MagicThunderStrike.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicThunderStrike, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicThunderStrike );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-thunder-strike';

      /// Indica se magia é disparada
      magic.isShot = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Relâmpago';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'O capitão nos motivava do palanque, sob um céu sem nuvens. E eis que um clarão repentino nos cega, e um ruído estrondoso nos ensurdece; ao nos recuperarmos, encontramos lá apenas seu corpo, torrado.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R4';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 5;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 5;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        '1 ataque de 5 pontos e 8 pontos de dano de choque é disparado contra o ocupante de alvo, se ele tiver condutividade.\n\n' +
        'Se lá houver mais ocupantes, o ataque mira o com maior condutividade ou, dentre estes, o primeiro a ter ocupado alvo.\n\n' +
        'Caso o alvo do ataque tenha condutividade 1, seu jogador pode usar 1 ponto de destino incontestável para negá-lo.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicThunderStrike.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicThunderStrike }
} );
