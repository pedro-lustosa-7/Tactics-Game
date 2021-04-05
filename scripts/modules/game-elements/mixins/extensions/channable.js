// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const channable = {};

/// Propriedades iniciais
Object.defineProperties( channable, {
  // Canaliza magia
  channel: {
    value: function ( magic ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.activity == 'active' );
        m.oAssert( magic instanceof m.Magic );
        m.oAssert( !magic.channeler || magic.channeler == this );
      }

      // Ativa magia, caso ela ainda não o tenha sido
      if( magic.activity != 'active' ) magic.activate( this );

      // Usa magia
      return magic.use();
    },
    writable: true, enumerable: true
  }
} );
