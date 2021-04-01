// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Voth = function ( config ) {
  // Superconstrutor
  m.Magic.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Voth, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Magic.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof Voth );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = magic.content.typeset;

      /// Senda
      typeset.path = 'voth';
    }
  }
} );

/// Propriedades do protótipo
Voth.prototype = Object.create( m.Magic.prototype, {
  // Construtor
  constructor: { value: Voth }
} );
