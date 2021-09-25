// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowSegment = function ( config ) {
  // Iniciação de propriedades
  FlowSegment.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.name && config.displayName );
    m.oAssert( config.parent instanceof m.FlowBlock );
  }

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = config.name;

  /// Nome para renderização
  this.displayName = config.displayName;

  // Superconstrutor
  m.FlowUnit.call( this, config );

  // Definição de propriedades pós-superconstrutor

  /// Estágios descendentes
  children: {
    let parentPeriod = this.getParentStage( m.FlowPeriod );

    if( parentPeriod instanceof m.CombatPeriod ) {
      this.children.push(
        new m.FlowParity( { parent: this, parity: 'odd' } ),
        new m.FlowParity( { parent: this, parity: 'even' } )
      );
    }
  }
}

/// Propriedades do construtor
Object.defineProperties( FlowSegment, {
  // Iniciação de propriedades
  init: {
    value: function ( segment ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( segment );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( segment instanceof FlowSegment );

      // Atribuição de propriedades iniciais

      /// Tipo de fluxo
      segment.flowType = 'segment';
    }
  }
} );

/// Propriedades do protótipo
FlowSegment.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowSegment }
} );
