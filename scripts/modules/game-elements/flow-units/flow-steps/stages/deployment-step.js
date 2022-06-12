// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const DeploymentStep = function ( config = {} ) {
  // Iniciação de propriedades
  DeploymentStep.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( config.parent instanceof m.SetupPhase );

  // Superconstrutor
  m.FlowStep.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  DeploymentStep.init = function ( step ) {
    // Chama 'init' ascendente
    m.FlowStep.init( step );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( step instanceof DeploymentStep );

    // Atribuição de propriedades iniciais

    /// Nome
    step.name = 'deployment-step';

    /// Nome de exibição
    step.displayName = m.languages.keywords.getFlow( step.name );

    /// Evento relacionado
    step.flowEvent = 'deploymentStep';

    /// Estágios descendentes
    step.children.push(
      new m.SetupTurn( { parent: step } )
    );
  }
}

/// Propriedades do protótipo
DeploymentStep.prototype = Object.create( m.FlowStep.prototype, {
  // Construtor
  constructor: { value: DeploymentStep }
} );
