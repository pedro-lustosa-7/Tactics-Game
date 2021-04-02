// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTear = function ( config ) {
  // Iniciação de propriedades
  MagicTear.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTear, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTear );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-tear';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Rasgar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Alcance
      stats.range = 'G2';

      /// Custo de fluxo
      stats.flowCost = 2;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia em uso persistente ou permanente.\n\n' +
        'Após tributado um mana igual à potência de alvo, alvo é afastado. Se a esse mana for aditado 3, alvo é, ao invés disso, findado.';
    }
  }
} );

/// Propriedades do protótipo
MagicTear.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicTear }
} );
