// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Faoth = function ( config ) {
  // Superconstrutor
  m.Magic.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Faoth, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Magic.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof Faoth );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = magic.content.typeset;

      /// Senda
      typeset.path = 'faoth';
    }
  }
} );

/// Propriedades do protótipo
Faoth.prototype = Object.create( m.Magic.prototype, {
  // Construtor
  constructor: { value: Faoth }
} );
