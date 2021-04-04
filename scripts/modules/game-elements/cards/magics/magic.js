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
    m.oAssert( [ 'R0', 'R1', 'R2', 'R3', 'R4', 'R5', 'G1', 'G2' ].includes( stats.current.range ) );
    m.oAssert( [ 'min', 'max' ].every( value => stats.current.manaCost[ value ] >= 0 && stats.current.manaCost[ value ] <= 20 ) );
    m.oAssert( stats.current.flowCost >= 0 && stats.current.flowCost <= 10 );

    // Para magias polares
    if( typeset.polarity != 'apolar' ) m.oAssert( Object.values( this.oppositeMagic ).every( value => value ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = m.displayTexts.getPath( typeset.path );

  //// Estatísticas

  ///// Originais
  Object.oAssign( stats.base, stats.current );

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

      /// Indica magia que se opõe a atual
      magic.oppositeMagic = {};

      // Atribuição de propriedades de 'maxAttachments'
      let maxAttachments = magic.maxAttachments;

      /// Magias
      maxAttachments.magic = 1;

      // Atribuição de propriedades de 'oppositeMagic'
      let oppositeMagic = magic.oppositeMagic;

      /// Título da magia oposta
      oppositeMagic.title = '';

      /// Construtor da magia oposta
      oppositeMagic.constructor = null;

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

      /// Original
      stats.base = {};

      /// Atual
      stats.current = {};

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = stats.current;

      /// Alcance
      currentStats.range = '';

      /// Custo de fluxo
      currentStats.flowCost = 0;

      /// Custo de mana
      currentStats.manaCost = {};

      /// Potência
      currentStats.potency = 0;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana mínimo
      currentManaCost.min = 1;

      /// Custo de mana máximo
      currentManaCost.max = 20;
    }
  }
} );

/// Propriedades do protótipo
Magic.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Magic }
} );
