// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const NonCombatAction = function ( config = {} ) {
  // Superconstrutor
  m.GameAction.call( this );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  NonCombatAction.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof NonCombatAction );

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Alvo do cometimento
    commitment.target = 'player';
  }
}

/// Propriedades do protótipo
NonCombatAction.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: NonCombatAction }
} );
