// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicSuppress = function ( config ) {
  // Iniciação de propriedades
  MagicSuppress.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicSuppress, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicSuppress );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-suppress';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Suprimir';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'A magia do inimigo mais inócua é aquela que nunca é usada.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Being;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R3';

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
        'Alvo deve ter lançado uma intermissão de canalização ainda aberta, cuja magia deve ter potência.\n\n' +
        'Afasta a magia da intermissão de alvo. Podes usar 1 ponto de destino contestável para, ao invés disso, findá-la.\n\n' +
        'O custo de mana desta magia é igual à potência da magia mirada vezes 1.5, arredondado para cima.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicSuppress.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicSuppress }
} );
