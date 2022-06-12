// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SetupPhase = function ( config = {} ) {
  // Iniciação de propriedades
  SetupPhase.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( config.parent instanceof m.FlowRound );

  // Superconstrutor
  m.FlowPhase.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SetupPhase.init = function ( phase ) {
    // Chama 'init' ascendente
    m.FlowPhase.init( phase );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( phase instanceof SetupPhase );

    // Atribuição de propriedades iniciais

    /// Nome
    phase.name = 'setup-phase';

    /// Nome de exibição
    phase.displayName = m.languages.keywords.getFlow( phase.name );

    /// Evento relacionado
    phase.flowEvent = 'setupPhase';

    /// Estágios descendentes
    phase.children.push(
      new m.ArrangementStep( { parent: phase } ),
      new m.DeploymentStep( { parent: phase } ),
      new m.AllocationStep( { parent: phase } )
    );
  }
}

/// Propriedades do protótipo
SetupPhase.prototype = Object.create( m.FlowPhase.prototype, {
  // Construtor
  constructor: { value: SetupPhase }
} );
