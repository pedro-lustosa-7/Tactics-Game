// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowParity = function ( config ) {
  // Iniciação de propriedades
  FlowParity.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'odd', 'even' ].includes( config.parity ) );
    m.oAssert( [ m.SetupTurn, m.FlowSegment, m.RedeploymentPeriod ].some( flowUnit => config.parent instanceof flowUnit ) );
  }

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${config.parity}-${this.name}`;

  /// Nome para renderização
  this.displayName = config.parity == 'odd' ? 'Paridade Ímpar' : 'Paridade Par';

  /// Paridade
  this.parity = config.parity;

  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( FlowParity, {
  // Iniciação de propriedades
  init: {
    value: function ( parity ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( parity );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( parity instanceof FlowParity );

      // Atribuição de propriedades iniciais

      /// Nome
      parity.name = 'parity';

      /// Tipo de fluxo
      parity.flowType = 'parity';

      /// Paridade
      parity.parity = '';
    }
  }
} );

/// Propriedades do protótipo
FlowParity.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowParity }
} );
