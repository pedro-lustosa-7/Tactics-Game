// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const AllocationStep = function ( config = {} ) {
  // Iniciação de propriedades
  AllocationStep.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( config.parent instanceof m.SetupPhase );

  // Superconstrutor
  m.FlowStep.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  AllocationStep.init = function ( step ) {
    // Chama 'init' ascendente
    m.FlowStep.init( step );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( step instanceof AllocationStep );

    // Atribuição de propriedades iniciais

    /// Nome
    step.name = 'allocation-step';

    /// Nome de exibição
    step.displayName = m.languages.keywords.getFlow( step.name );

    /// Evento relacionado
    step.flowEvent = 'allocationStep';

    /// Estágios descendentes
    step.children.push(
      new m.SetupTurn( { parent: step } )
    );
  }
}

/// Propriedades do protótipo
AllocationStep.prototype = Object.create( m.FlowStep.prototype, {
  // Construtor
  constructor: { value: AllocationStep }
} );
