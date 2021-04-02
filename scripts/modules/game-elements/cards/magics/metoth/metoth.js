// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Metoth = function ( config ) {
  // Superconstrutor
  m.Magic.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Metoth, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Magic.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof Metoth );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = magic.content.typeset;

      /// Uso
      typeset.usage = 'static';

      /// Senda
      typeset.path = 'metoth';
    }
  }
} );

/// Propriedades do protótipo
Metoth.prototype = Object.create( m.Magic.prototype, {
  // Construtor
  constructor: { value: Metoth }
} );
