// Módulos
import * as m from '../../../../../modules.js';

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
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R3';

      /// Custo de fluxo
      currentStats.flowCost = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Esta magia apenas pode ser usada na intermissão de uso de alvo, que deve ser uma magia não sustentada e com custo de mana.\n\n' +
        'Após tributado um mana maior ou igual à potência de alvo vezes 1.5 – arredondado para cima –, alvo é afastado. Se esse mana for maior do que a potência por pelo menos 5 unidades, alvo é, ao invés disso, findado.';
    }
  }
} );

/// Propriedades do protótipo
MagicSuppress.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicSuppress }
} );
