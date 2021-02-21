// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const GameRound = function ( config ) {
  // Iniciação de propriedades
  GameRound.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( !config?.parent );

  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( GameRound, {
  // Iniciação de propriedades
  init: {
    value: function ( round ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( round );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( round instanceof GameRound );

      // Atribuição de propriedades iniciais

      /// Tipo de unidade do fluxo
      round.flowType = 'round';

      /// Estágios descendentes
      round.children.push(
        new m.SetupPhase( { parent: round } ),
        new m.BattlePhase( { parent: round } )
      );
    }
  }
} );

/// Propriedades do protótipo
GameRound.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: GameRound }
} );
