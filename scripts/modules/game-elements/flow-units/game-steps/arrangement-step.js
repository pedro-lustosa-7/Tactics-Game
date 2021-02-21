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
  m.GameStep.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( ArrangementStep, {
  // Iniciação de propriedades
  init: {
    value: function ( step ) {
      // Chama 'init' ascendente
      m.GameStep.init( step );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( step instanceof ArrangementStep );

      // Atribuição de propriedades iniciais

      /// Estágios descendentes
      step.children.push()
    }
  }
} );

/// Propriedades do protótipo
ArrangementStep.prototype = Object.create( m.GameStep.prototype, {
  // Construtor
  constructor: { value: ArrangementStep }
} );
