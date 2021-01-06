// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Human = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas

    ///// Atributos
    attributes.health = 36;
    attributes.initiative = 5;
    attributes.stamina = 5;
    attributes.agility = 5;
    attributes.will = 5;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ roleType, fighting ] = [ typeset.role.type, stats.combativeness.fighting ];

    // Atributos
    switch( typeset.experience.level ) {
      case 2:
        if( roleType == 'melee' ) {
          attributes.stamina += 1;
          attributes.will -= 2;
        }
        else if( roleType == 'ranged' ) {
          attributes.stamina -= 1;
          attributes.agility -= 1;
        }
        else if( roleType == 'magical' ) {
          attributes.stamina -= 2;
          attributes.agility -= 1;
        }
        break;
      case 3:
        if( roleType == 'melee' ) {
          attributes.stamina += 1;
          attributes.agility += 1;
          attributes.will -= 1;
        }
        else if( roleType == 'magical' ) {
          attributes.stamina -= 1;
          attributes.agility -= 1;
          attributes.will += 1;
        }
    }

    // Combatividade

    /// De lutador
    fighting.swords += 1;
    fighting.shields += 1;
  }
}

/// Propriedades do protótipo
Object.oCreate( Human, m.Humanoid );

/// Propriedades de 'content.typeset'
Object.defineProperties( Human.prototype.content.typeset, {
  // Raça
  race: {
    value: 'human', enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity.attacks'
Object.defineProperties( Human.prototype.content.stats.effectivity.attacks, {
  // Ataque desarmado
  unarmed: {
    value: {
      damage: 2, source: 'contusion', range: 'M1'
    },
    writable: true, enumerable: true
  }
} );
