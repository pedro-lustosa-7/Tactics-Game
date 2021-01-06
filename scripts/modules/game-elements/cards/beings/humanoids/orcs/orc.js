// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Orc = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas

    ///// Atributos
    attributes.health = 42;
    attributes.initiative = 7;
    attributes.stamina = 6;
    attributes.agility = 4;
    attributes.will = 4;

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
          attributes.agility += 1;
          attributes.will -= 2;
        }
        else if( roleType == 'ranged' ) {
          attributes.agility -= 1;
          attributes.will -= 1;
        }
        else if( roleType == 'magical' ) {
          attributes.stamina -= 2;
          attributes.agility -= 2;
          attributes.will += 1;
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
    fighting.unarmed += 1;
    fighting.clubs += 1;
    fighting.axes += 1;
    fighting.crossbows -= 1;
  }
}

/// Propriedades do protótipo
Object.oCreate( Orc, m.Humanoid );

/// Propriedades de 'content.typeset'
Object.defineProperties( Orc.prototype.content.typeset, {
  // Raça
  race: {
    value: 'orc', enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity.attacks'
Object.defineProperties( Orc.prototype.content.stats.effectivity.attacks, {
  // Ataque desarmado
  unarmed: {
    value: {
      damage: 3, source: 'contusion', range: 'M1'
    },
    writable: true, enumerable: true
  }
} );
