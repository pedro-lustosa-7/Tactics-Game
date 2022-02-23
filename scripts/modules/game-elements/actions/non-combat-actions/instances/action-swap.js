// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionSwap = function ( config = {} ) {
  // Iniciação de propriedades
  ActionSwap.init( this );

  // Superconstrutor
  m.NonCombatAction.call( this );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionSwap.init = function ( action ) {
    // Chama 'init' ascendente
    m.NonCombatAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionSwap );

    // Atribuição de propriedades de propriedades iniciais

    /// Executa operação da ação
    action.execute = function () {
      console.log( 1 );
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Grau de cometimento
    commitment.degree = 1;
  }
}

/// Propriedades do protótipo
ActionSwap.prototype = Object.create( m.NonCombatAction.prototype, {
  // Construtor
  constructor: { value: ActionSwap }
} );
