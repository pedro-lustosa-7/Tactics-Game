// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DeploymentStep = function ( config ) {
  // Iniciação de propriedades
  DeploymentStep.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.SetupPhase );

  // Superconstrutor
  m.FlowStep.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( DeploymentStep, {
  // Iniciação de propriedades
  init: {
    value: function ( step ) {
      // Chama 'init' ascendente
      m.FlowStep.init( step );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( step instanceof DeploymentStep );

      // Atribuição de propriedades iniciais

      /// Nome
      step.name = 'deployment-step';

      /// Nome para renderização
      step.displayName = 'Etapa da Mobilização';

      /// Estágios descendentes
      step.children.push(
        new m.SetupTurn( { parent: step } )
      )
    }
  }
} );

/// Propriedades do protótipo
DeploymentStep.prototype = Object.create( m.FlowStep.prototype, {
  // Construtor
  constructor: { value: DeploymentStep }
} );
