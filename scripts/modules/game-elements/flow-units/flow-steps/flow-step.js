// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowStep = function ( config ) {
  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( FlowStep, {
  // Iniciação de propriedades
  init: {
    value: function ( step ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( step );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( step instanceof FlowStep );

      // Atribuição de propriedades iniciais

      /// Tipo de unidade do fluxo
      step.flowType = 'step';
    }
  }
} );

/// Propriedades do protótipo
FlowStep.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowStep }
} );
