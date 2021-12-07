// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const AlertModal = function ( config = {} ) {
  // Iniciação de propriedades
  AlertModal.init( this );

  // Superconstrutor
  m.GameModal.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  AlertModal.init = function ( alertModal ) {
    // Chama 'init' ascendente
    m.GameModal.init( alertModal );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( alertModal instanceof AlertModal );

    // Atribuição de propriedades iniciais

    /// Nome
    alertModal.name = 'alert-modal';
  }
}

/// Propriedades do protótipo
AlertModal.prototype = Object.create( m.GameModal.prototype, {
  // Construtor
  constructor: { value: AlertModal }
} );
