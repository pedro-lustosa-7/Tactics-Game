// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BattleStep = function ( config ) {
  // Iniciação de propriedades
  BattleStep.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.BattlePhase );

  // Superconstrutor
  m.GameStep.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BattleStep, {
  // Iniciação de propriedades
  init: {
    value: function ( step ) {
      // Chama 'init' ascendente
      m.GameStep.init( step );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( step instanceof BattleStep );

      // Atribuição de propriedades iniciais

      /// Estágios descendentes
      step.children.push()
    }
  }
} );

/// Propriedades do protótipo
BattleStep.prototype = Object.create( m.GameStep.prototype, {
  // Construtor
  constructor: { value: BattleStep }
} );
