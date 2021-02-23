// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BattlePhase = function ( config ) {
  // Iniciação de propriedades
  BattlePhase.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.FlowRound );

  // Superconstrutor
  m.FlowPhase.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BattlePhase, {
  // Iniciação de propriedades
  init: {
    value: function ( phase ) {
      // Chama 'init' ascendente
      m.FlowPhase.init( phase );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( phase instanceof BattlePhase );

      // Atribuição de propriedades iniciais

      /// Nome
      phase.name = 'battle-phase';

      /// Nome para renderização
      phase.displayName = 'Fase da Batalha';

      /// Estágios descendentes
      phase.children.push(
        new m.BattleStep( { parent: phase } )
      );
    }
  }
} );

/// Propriedades do protótipo
BattlePhase.prototype = Object.create( m.FlowPhase.prototype, {
  // Construtor
  constructor: { value: BattlePhase }
} );
