// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const GradualCondition = function ( config = {} ) {
  // Superconstrutor
  m.GameCondition.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GradualCondition.init = function ( condition ) {
    // Chama 'init' ascendente
    m.GameCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof GradualCondition );

    // Atribuição de propriedades iniciais

    /// Quantidade de marcadores
    condition.markers = 0;
  }
}

/// Propriedades do protótipo
GradualCondition.prototype = Object.create( m.GameCondition.prototype, {
  // Construtor
  constructor: { value: GradualCondition }
} );
