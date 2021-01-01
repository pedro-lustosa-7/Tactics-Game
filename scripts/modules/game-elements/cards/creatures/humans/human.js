// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Human = function ( config ) {
  // Identificadores


  // Validação


  // Superconstrutor
  m.Creature.call( this, config );

  // Atribuição de propriedades pós-superconstrutor


}

/// Propriedades do protótipo
Human.prototype = Object.create( m.Creature.prototype, {
  // Construtor
  constructor: {
    value: Human, enumerable: true
  }
} );

/// Propriedades de 'content.typification'
Object.defineProperties( m.Human.prototype.content.typeset, {
  // Raça
  race: {
    value: 'human', enumerable: true
  }
} );
