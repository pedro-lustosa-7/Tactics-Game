// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowSegment = function ( config ) {
  // Iniciação de propriedades
  FlowSegment.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.FlowBlock );

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = config.name;

  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( FlowSegment, {
  // Iniciação de propriedades
  init: {
    value: function ( segment ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( segment );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( segment instanceof FlowSegment );

      // Atribuição de propriedades iniciais

      /// Tipo de unidade do fluxo
      segment.flowType = 'segment';
    }
  }
} );

/// Propriedades do protótipo
FlowSegment.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowSegment }
} );
