// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BattleTurn = function ( config ) {
  // Iniciação de propriedades
  BattleTurn.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.BattleStep );

  // Superconstrutor
  m.FlowTurn.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BattleTurn, {
  // Iniciação de propriedades
  init: {
    value: function ( turn ) {
      // Chama 'init' ascendente
      m.FlowTurn.init( turn );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( turn instanceof BattleTurn );

      // Atribuição de propriedades iniciais

      /// Nome
      turn.name = 'battle-turn';

      /// Estágios descendentes
      turn.children.push(
        new m.BreakPeriod( { name: 'precombat', parent: turn } ),
        new m.CombatPeriod( { parent: turn } ),
        new m.BreakPeriod( { name: 'postcombat', parent: turn } ),
        new m.DeploymentPeriod( { parent: turn } )
      )
    }
  }
} );

/// Propriedades do protótipo
BattleTurn.prototype = Object.create( m.FlowTurn.prototype, {
  // Construtor
  constructor: { value: BattleTurn }
} );
