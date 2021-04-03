// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicScavenge = function ( config ) {
  // Iniciação de propriedades
  MagicScavenge.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicScavenge, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicScavenge );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-scavenge';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Reciclar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Magias interrompidas imperfeitamente deixam resíduos mânicos, que podem ser coletados por os que souberem onde procurar.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Alcance
      stats.range = 'G2';

      /// Custo de fluxo
      stats.flowCost = 2;

      // Atribuição de propriedades de 'content.stats.manaCost.current'
      let currentMana = stats.manaCost.current;

      /// Custo Mínimo
      currentMana.min = 0;

      /// Custo Máximo
      currentMana.max = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia sua afastada.\n\n' +
        'Finda alvo, e restaura 4 de mana de Metoth do dono.';
    }
  }
} );

/// Propriedades do protótipo
MagicScavenge.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicScavenge }
} );
