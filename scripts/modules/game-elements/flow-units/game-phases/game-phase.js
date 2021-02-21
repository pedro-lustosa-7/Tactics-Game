// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const GamePhase = function ( config ) {
  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( GamePhase, {
  // Iniciação de propriedades
  init: {
    value: function ( phase ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( phase );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( phase instanceof GamePhase );

      // Atribuição de propriedades iniciais

      /// Tipo de unidade do fluxo
      phase.flowType = 'phase';
    }
  }
} );

/// Propriedades do protótipo
GamePhase.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: GamePhase }
} );
