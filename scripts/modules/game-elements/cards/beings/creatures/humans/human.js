// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Human = function ( config ) {
  // Identificadores


  // Validação


  // Superconstrutor
  m.Creature.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ stats, fighting ] = [ this.content.stats, this.content.stats.fighting ];

    // De lutador
    fighting.swords += 1;
    fighting.shields += 1;
  }
}

/// Propriedades do protótipo
Human.prototype = Object.create( m.Creature.prototype, {
  // Construtor
  constructor: {
    value: Human, enumerable: true
  }
} );

/// Propriedades de 'content.typeset'
Object.defineProperties( m.Human.prototype.content.typeset, {
  // Raça
  race: {
    value: 'human', enumerable: true
  }
} );

/// Propriedades de 'content.stats'
Object.defineProperties( m.Human.prototype.content.stats, {
  // Habilidade de luta
  fighting: {
    value: {}, enumerable: true
  }
} );
