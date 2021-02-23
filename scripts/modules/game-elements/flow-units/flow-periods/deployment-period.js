// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DeploymentPeriod = function ( config ) {
  // Iniciação de propriedades
  DeploymentPeriod.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.BattleTurn );

  // Superconstrutor
  m.FlowPeriod.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( DeploymentPeriod, {
  // Iniciação de propriedades
  init: {
    value: function ( period ) {
      // Chama 'init' ascendente
      m.FlowPeriod.init( period );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( period instanceof DeploymentPeriod );

      // Atribuição de propriedades iniciais

      /// Nome
      period.name = 'deployment-period';

      /// Nome para renderização
      period.displayName = 'Período da Mobilização';

      /// Estágios descendentes
      period.children.push(
        new m.FlowParity( { parent: period, parity: 'odd' } ),
        new m.FlowParity( { parent: period, parity: 'even' } )
      )
    }
  }
} );

/// Propriedades do protótipo
DeploymentPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: DeploymentPeriod }
} );
