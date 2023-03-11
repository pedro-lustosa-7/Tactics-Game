// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowStep = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) m.oAssert( typeof this.checkEndConditions == 'function' );

  // Superconstrutor
  m.FlowUnit.call( this, config );

  // Eventos

  /// Para limpeza de informações relativas a ações de cartas
  m.events.flowChangeStart.finish.add( this, m.GameAction.clearCardsData, { context: m.GameAction } );

  /// Para controle dos textos suspensos de entes
  m.events.flowChangeStart.transit.add( this, m.Being.controlHoverText, { context: m.Being } );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FlowStep.init = function ( step ) {
    // Chama 'init' ascendente
    m.FlowUnit.init( step );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( step instanceof FlowStep );

    // Atribuição de propriedades iniciais

    /// Tipo de fluxo
    step.flowType = 'step';
  }
}

/// Propriedades do protótipo
FlowStep.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowStep }
} );
