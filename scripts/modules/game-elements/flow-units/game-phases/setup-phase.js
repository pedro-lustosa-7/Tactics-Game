// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const SetupPhase = function ( config ) {
  // Iniciação de propriedades
  SetupPhase.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.GameRound );

  // Superconstrutor
  m.GamePhase.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( SetupPhase, {
  // Iniciação de propriedades
  init: {
    value: function ( phase ) {
      // Chama 'init' ascendente
      m.GamePhase.init( phase );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( phase instanceof SetupPhase );

      // Atribuição de propriedades iniciais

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
SetupPhase.prototype = Object.create( m.GamePhase.prototype, {
  // Construtor
  constructor: { value: SetupPhase }
} );
