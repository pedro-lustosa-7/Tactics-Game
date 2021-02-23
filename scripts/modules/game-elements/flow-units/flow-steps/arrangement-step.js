// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ArrangementStep = function ( config ) {
  // Iniciação de propriedades
  ArrangementStep.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.SetupPhase );

  // Superconstrutor
  m.FlowStep.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( ArrangementStep, {
  // Iniciação de propriedades
  init: {
    value: function ( step ) {
      // Chama 'init' ascendente
      m.FlowStep.init( step );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( step instanceof ArrangementStep );

      // Atribuição de propriedades iniciais

      /// Nome
      step.name = 'arrangement-step';

      /// Nome para renderização
      step.displayName = 'Etapa da Montagem';

      /// Estágios descendentes
      step.children.push(
        new m.SetupTurn( { parent: step } )
      )
    }
  }
} );

/// Propriedades do protótipo
ArrangementStep.prototype = Object.create( m.FlowStep.prototype, {
  // Construtor
  constructor: { value: ArrangementStep }
} );
