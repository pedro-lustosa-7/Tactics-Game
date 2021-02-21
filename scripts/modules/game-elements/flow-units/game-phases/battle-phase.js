// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BattlePhase = function ( config ) {
  // Iniciação de propriedades
  BattlePhase.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.GameRound );

  // Superconstrutor
  m.GamePhase.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BattlePhase, {
  // Iniciação de propriedades
  init: {
    value: function ( phase ) {
      // Chama 'init' ascendente
      m.GamePhase.init( phase );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( phase instanceof BattlePhase );

      // Atribuição de propriedades iniciais

      /// Estágios descendentes
      phase.children.push(
        new m.BattleStep( { parent: phase } )
      );
    }
  }
} );

/// Propriedades do protótipo
BattlePhase.prototype = Object.create( m.GamePhase.prototype, {
  // Construtor
  constructor: { value: BattlePhase }
} );
