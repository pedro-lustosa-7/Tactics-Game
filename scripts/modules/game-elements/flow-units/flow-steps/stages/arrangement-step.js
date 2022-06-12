// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ArrangementStep = function ( config = {} ) {
  // Iniciação de propriedades
  ArrangementStep.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( config.parent instanceof m.SetupPhase );

  // Superconstrutor
  m.FlowStep.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ArrangementStep.init = function ( step ) {
    // Chama 'init' ascendente
    m.FlowStep.init( step );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( step instanceof ArrangementStep );

    // Atribuição de propriedades iniciais

    /// Nome
    step.name = 'arrangement-step';

    /// Nome de exibição
    step.displayName = m.languages.keywords.getFlow( step.name );

    /// Evento relacionado
    step.flowEvent = 'arrangementStep';

    /// Estágios descendentes
    step.children.push(
      new m.SetupTurn( { parent: step } )
    );
  }
}

/// Propriedades do protótipo
ArrangementStep.prototype = Object.create( m.FlowStep.prototype, {
  // Construtor
  constructor: { value: ArrangementStep }
} );
