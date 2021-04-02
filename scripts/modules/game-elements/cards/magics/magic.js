// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Magic = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ 'metoth', 'enoth', 'powth', 'voth', 'faoth' ].includes( typeset.path ) );
    m.oAssert( [ 'positive', 'apolar', 'negative' ].includes( typeset.polarity ) );
    m.oAssert( [ 'immediate', 'sustained', 'persistent', 'permanent' ].includes( typeset.duration ) );
    m.oAssert( stats.flowCost <= 10 && stats.flowCost >= 0 );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = m.displayTexts.getPath( typeset.path );

  //// Estatísticas

  ///// Custo de mana original
  Object.oAssign( stats.manaCost.base, stats.manaCost.current );

  // Superconstrutor
  m.Card.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Magic, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Card.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof Magic );

      // Atribuição de propriedades iniciais

      /// Indica se magia está sendo usada
      magic.isInUse = false;

      // Atribuição de propriedades de 'maxAttachments'
      let maxAttachments = magic.maxAttachments;

      /// Magias
      maxAttachments.magic = 1;

      // Atribuição de propriedades de 'content.typeset'
      let typeset = magic.content.typeset;

      /// Uso
      typeset.usage = 'dynamic';

      /// Senda
      typeset.path = '';

      /// Polaridade
      typeset.polarity = 'apolar';

      /// Duração
      typeset.duration = '';

      // Atribuição de propriedades de 'content.stats'
      let stats = magic.content.stats;

      /// Alcance
      stats.range = '';

      /// Custo de fluxo
      stats.flowCost = 0;

      /// Custo de mana
      stats.manaCost = {};

      /// Potência
      stats.potency = 0;

      // Atribuição de propriedades de 'content.stats.manaCost'
      let manaCost = stats.manaCost;

      /// Original
      manaCost.base = {};

      /// Atual
      manaCost.current = {};

      // Atribuição de propriedades de 'content.stats.manaCost.current'
      let currentCost = manaCost.current;

      /// Custo mínimo
      currentCost.min = 1;

      /// Custo máximo
      currentCost.max = 20;
    }
  }
} );

/// Propriedades do protótipo
Magic.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Magic }
} );
