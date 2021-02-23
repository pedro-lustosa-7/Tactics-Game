// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const AllocationStep = function ( config ) {
  // Iniciação de propriedades
  AllocationStep.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.SetupPhase );

  // Superconstrutor
  m.FlowStep.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( AllocationStep, {
  // Iniciação de propriedades
  init: {
    value: function ( step ) {
      // Chama 'init' ascendente
      m.FlowStep.init( step );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( step instanceof AllocationStep );

      // Atribuição de propriedades iniciais

      /// Nome
      step.name = 'allocation-step';

      /// Nome para renderização
      step.displayName = 'Etapa da Alocação';

      /// Estágios descendentes
      step.children.push(
        new m.SetupTurn( { parent: step } )
      )
    }
  }
} );

/// Propriedades do protótipo
AllocationStep.prototype = Object.create( m.FlowStep.prototype, {
  // Construtor
  constructor: { value: AllocationStep }
} );
