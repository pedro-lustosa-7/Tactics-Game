// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Creature = function ( config ) {
  // Identificadores


  // Validação

  // Superconstrutor
  m.Being.call( this, config );

  // Atribuição de propriedades pós-superconstrutor
}

/// Propriedades do protótipo
Creature.prototype = Object.create( m.Being.prototype, {
  // Construtor
  constructor: {
    value: Creature, enumerable: true
  }
} );
