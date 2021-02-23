// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CombatPeriod = function ( config ) {
  // Iniciação de propriedades
  CombatPeriod.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.BattleTurn );

  // Superconstrutor
  m.FlowPeriod.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( CombatPeriod, {
  // Iniciação de propriedades
  init: {
    value: function ( period ) {
      // Chama 'init' ascendente
      m.FlowPeriod.init( period );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( period instanceof CombatPeriod );

      // Atribuição de propriedades iniciais

      /// Nome
      period.name = 'combat-period';

      /// Nome para renderização
      period.displayName = 'Período do Combate';

      /// Estágios descendentes
      period.children.push(
        new m.FlowBlock( { name: 'block-3', displayName: 'Bloco 3', parent: period, segments: 10 } ),
        new m.FlowBlock( { name: 'block-2', displayName: 'Bloco 2', parent: period, segments: 10 } ),
        new m.FlowBlock( { name: 'block-1', displayName: 'Bloco 1', parent: period, segments: 10 } )
      )
    }
  }
} );

/// Propriedades do protótipo
CombatPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: CombatPeriod }
} );
