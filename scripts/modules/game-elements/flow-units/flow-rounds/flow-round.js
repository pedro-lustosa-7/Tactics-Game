// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowRound = function ( config ) {
  // Iniciação de propriedades
  FlowRound.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( !config?.parent );

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = config?.name || this.name;

  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( FlowRound, {
  // Iniciação de propriedades
  init: {
    value: function ( round ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( round );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( round instanceof FlowRound );

      // Atribuição de propriedades iniciais

      /// Nome
      round.name = 'round';

      /// Nome para renderização
      round.displayName = 'Rodada';

      /// Tipo de fluxo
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
FlowRound.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowRound }
} );
