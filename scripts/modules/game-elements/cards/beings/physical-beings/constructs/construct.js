// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Construct = function ( config ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'salamander', 'golem' ].includes( typeset.race ) );

  // Superconstrutor
  m.PhysicalBeing.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Construct, {
  // Iniciação de propriedades
  init: {
    value: function ( construct ) {
      // Chama 'init' ascendente
      m.PhysicalBeing.init( construct );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( construct instanceof Construct );

      // Atribuição de propriedades iniciais

      /// Indica se carta é uma ficha
      construct.isToken = true;

      // Atribuição de propriedades de 'maxAttachments'
      let maxAttachments = construct.maxAttachments;

      /// Magias
      maxAttachments.magic = 3;

      // Atribuição de propriedades de 'content'
      let content = construct.content;

      /// Subtítulo
      content.subtitle = m.displayTexts.getAttachability( 'Construct' );

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 0;

      /// Iniciativa
      currentAttributes.initiative = 0;

      /// Agilidade
      currentAttributes.agility = 0;

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      let currentNaturalEffectivity = content.stats.effectivity.natural.current;

      /// Resistências
      Object.assign( currentNaturalEffectivity.resistances, {
        // Elementais
        shock: Infinity,
        // Astrais
        ether: Infinity
      } );
    }
  }
} );

/// Propriedades do protótipo
Construct.prototype = Object.create( m.PhysicalBeing.prototype, {
  // Construtor
  constructor: { value: Construct }
} );
