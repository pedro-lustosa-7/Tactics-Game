// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const PhysicalBeing = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'small', 'medium', 'large' ].includes( typeset.size ) );

  // Superconstrutor
  m.Being.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( PhysicalBeing, {
  // Iniciação de propriedades
  init: {
    value: function ( physicalBeing ) {
      // Chama 'init' ascendente
      m.Being.init( physicalBeing );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( physicalBeing instanceof PhysicalBeing );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = physicalBeing.content.typeset;

      /// Ambiente
      typeset.environment = 'physical';

      /// Tamanho
      typeset.size = '';
    }
  }
} );

/// Propriedades do protótipo
PhysicalBeing.prototype = Object.create( m.Being.prototype, {
  // Construtor
  constructor: { value: PhysicalBeing }
} );
