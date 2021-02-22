// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BreakPeriod = function ( config ) {
  // Iniciação de propriedades
  BreakPeriod.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( config.name );
    m.oAssert( config.parent instanceof m.BattleTurn );
  }

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${ config.name }-${ this.name }`;

  // Superconstrutor
  m.FlowPeriod.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BreakPeriod, {
  // Iniciação de propriedades
  init: {
    value: function ( period ) {
      // Chama 'init' ascendente
      m.FlowPeriod.init( period );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( period instanceof BreakPeriod );

      // Atribuição de propriedades iniciais

      /// Nome
      period.name = 'break-period';

      /// Estágios descendentes
      period.children.push(
        new m.FlowBlock( { name: 'traits-block', parent: period, segments: 3 } ),
        new m.FlowBlock( { name: 'magics-block', parent: period, segments: 20 } )
      )
    }
  }
} );

/// Propriedades do protótipo
BreakPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: BreakPeriod }
} );
