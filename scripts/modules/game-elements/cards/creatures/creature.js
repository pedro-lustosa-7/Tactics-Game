// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Creature = function ( config ) {
  // Identificadores


  // Validação


  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  this.content.subtitle = this.displayRace();

  // Superconstrutor
  m.Card.call( this, config );
}

/// Propriedades do protótipo
Creature.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: {
    value: Creature, enumerable: true
  },
  // Exibe raça da carta em formato para renderização
  displayRace: {
    value: function () {
      switch( this.content.typeset.race ) {
        case 'human':
          return 'Humano';
        default:
          return 'Criatura';
      }
    },
    enumerable: true
  }
} );


/// Propriedades de 'content.typeset'
Object.defineProperties( m.Creature.prototype.content.typeset, {
  // Raça
  race: {
    value: '', writable: true, enumerable: true
  }
} );
