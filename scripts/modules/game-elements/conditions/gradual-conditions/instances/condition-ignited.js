// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConditionIgnited = function ( config = {} ) {
  // Iniciação de propriedades
  ConditionIgnited.init( this );

  // Superconstrutor
  m.GradualCondition.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConditionIgnited.init = function ( condition ) {
    // Chama 'init' ascendente
    m.GradualCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof ConditionIgnited );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = 'condition-ignited';

    /// Define ou redefine quantidade de marcadores da condição
    condition.increase = function () {
      
    }
  }
}

/// Propriedades do protótipo
ConditionIgnited.prototype = Object.create( m.GradualCondition.prototype, {
  // Construtor
  constructor: { value: ConditionIgnited }
} );
