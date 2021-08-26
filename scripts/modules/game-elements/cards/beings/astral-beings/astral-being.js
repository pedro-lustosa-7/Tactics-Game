// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const AstralBeing = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'spirit', 'demon', 'angel', 'tulpa' ].includes( typeset.race ) );

  // Superconstrutor
  m.Being.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( AstralBeing, {
  // Iniciação de propriedades
  init: {
    value: function ( astralBeing ) {
      // Chama 'init' ascendente
      m.Being.init( astralBeing );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( astralBeing instanceof AstralBeing );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = astralBeing.content.typeset;

      /// Ambiente
      typeset.environment = 'astral';

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      let currentNaturalEffectivity = astralBeing.content.stats.effectivity.natural.current;

      /// Resistências
      Object.assign( currentNaturalEffectivity.resistances, {
        // Físicas
        concussion: Infinity, pierce: Infinity, slash: Infinity,
        // Elementais
        fire: Infinity, shock: Infinity
      } );
    }
  }
} );

/// Propriedades do protótipo
AstralBeing.prototype = Object.create( m.Being.prototype, {
  // Construtor
  constructor: { value: AstralBeing }
} );
