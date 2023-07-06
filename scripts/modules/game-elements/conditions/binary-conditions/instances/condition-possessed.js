// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConditionPossessed = function ( config = {} ) {
  // Iniciação de propriedades
  ConditionPossessed.init( this );

  // Superconstrutor
  m.BinaryCondition.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConditionPossessed.init = function ( condition ) {
    // Chama 'init' ascendente
    m.BinaryCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof ConditionPossessed );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = 'condition-possessed';

    /// Nome do estágio limite para remoção da condição
    condition.maxExpireStageName = 'combat-period';
  }
}

/// Propriedades do protótipo
ConditionPossessed.prototype = Object.create( m.BinaryCondition.prototype, {
  // Construtor
  constructor: { value: ConditionPossessed }
} );
