// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameAction = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name );
    m.oAssert( [ 'player', 'card' ].includes( this.commitment.target ) );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GameAction.init = function ( action ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof GameAction );

    // Atribuição de propriedades iniciais

    /// Nome
    action.name = '';

    /// Cometimento da ação
    action.commitment = {};

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Alvo do cometimento
    commitment.target = '';

    /// Grau de cometimento
    commitment.degree = 0;
  }
}
