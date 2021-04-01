// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Enoth = function ( config ) {
  // Superconstrutor
  m.Magic.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Enoth, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Magic.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof Enoth );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = magic.content.typeset;

      /// Senda
      typeset.path = 'enoth';
    }
  }
} );

/// Propriedades do protótipo
Enoth.prototype = Object.create( m.Magic.prototype, {
  // Construtor
  constructor: { value: Enoth }
} );
