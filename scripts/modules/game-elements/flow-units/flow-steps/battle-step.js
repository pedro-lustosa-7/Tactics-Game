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
  m.FlowStep.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BattleStep, {
  // Iniciação de propriedades
  init: {
    value: function ( step ) {
      // Chama 'init' ascendente
      m.FlowStep.init( step );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( step instanceof BattleStep );

      // Atribuição de propriedades iniciais

      /// Nome
      step.name = 'battle-step';

      /// Nome para renderização
      step.displayName = 'Etapa da Batalha';

      /// Estágios descendentes
      step.children.push(
        new m.BattleTurn( { parent: step } )
      )
    }
  }
} );

/// Propriedades do protótipo
BattleStep.prototype = Object.create( m.FlowStep.prototype, {
  // Construtor
  constructor: { value: BattleStep }
} );
