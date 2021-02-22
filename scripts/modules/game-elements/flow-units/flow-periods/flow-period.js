// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowPeriod = function ( config ) {
  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( FlowPeriod, {
  // Iniciação de propriedades
  init: {
    value: function ( period ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( period );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( period instanceof FlowPeriod );

      // Atribuição de propriedades iniciais

      /// Tipo de unidade do fluxo
      period.flowType = 'period';
    }
  }
} );

/// Propriedades do protótipo
FlowPeriod.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowPeriod }
} );
