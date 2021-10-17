// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicEmpower = function ( config ) {
  // Iniciação de propriedades
  MagicEmpower.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicEmpower, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicEmpower );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-empower';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Potencializar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Quando se domina a manipulação mânica em sua forma mais pura, é possível canalizar magias potentes usando menos mana do que o usual.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 20;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia tua livre ou de dono, e com custo de mana.\n\n' +
        'Dobra a potência de alvo, após ela ser aferida.\n\n' +
        'O custo de mana para canalização desta magia é igual à metade do para canalização de alvo, arredondado para cima, e tributado ao mesmo tempo que o de alvo.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicEmpower.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicEmpower }
} );
