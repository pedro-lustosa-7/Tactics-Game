// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const SetupPhase = function ( config ) {
  // Iniciação de propriedades
  SetupPhase.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.FlowRound );

  // Superconstrutor
  m.FlowPhase.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( SetupPhase, {
  // Iniciação de propriedades
  init: {
    value: function ( phase ) {
      // Chama 'init' ascendente
      m.FlowPhase.init( phase );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( phase instanceof SetupPhase );

      // Atribuição de propriedades iniciais

      /// Nome
      phase.name = 'setup-phase';

      /// Nome para renderização
      phase.displayName = 'Fase do Preparo';

      /// Estágios descendentes
      phase.children.push(
        new m.ArrangementStep( { parent: phase } ),
        new m.DeploymentStep( { parent: phase } ),
        new m.AllocationStep( { parent: phase } )
      )
    }
  }
} );

/// Propriedades do protótipo
SetupPhase.prototype = Object.create( m.FlowPhase.prototype, {
  // Construtor
  constructor: { value: SetupPhase }
} );
