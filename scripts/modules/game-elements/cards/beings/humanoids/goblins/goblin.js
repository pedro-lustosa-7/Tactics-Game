// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Goblin = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas

    ///// Atributos
    attributes.current.health = 16;
    attributes.current.initiative = 8;
    attributes.current.stamina = 4;
    attributes.current.agility = 6;
    attributes.current.will = 3;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ roleType, fighting ] = [ typeset.role.type, stats.combativeness.fighting ];

    // Atributos

    /// Ajuste por nível de experiência
    if( typeset.experience.level == 2 ) {
      if( roleType == 'melee' ) {
        attributes.increase( 'stamina', 1 );
        attributes.decrease( 'will', 2 );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 'stamina', 1 );
        attributes.decrease( 'agility', 1 );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 'stamina', 2 );
        attributes.decrease( 'agility', 1 );
      }
    }

    /// Definição dos atributos de base da carta
    for( let attribute in attributes.current ) attributes.base[ attribute ] = attributes.current[ attribute ];

    // Combatividade

    /// De lutador
    { let [ meleeWeapons, rangedWeapons ] = [ fighting.weapons.melee, fighting.weapons.ranged ];

      for( let weapon in meleeWeapons ) meleeWeapons[ weapon ] = Math.max( meleeWeapons[ weapon ] - 1, 1 );

      for( let weapon in rangedWeapons ) rangedWeapons[ weapon ] = Math.max( rangedWeapons[ weapon ] - 1, 1 );
    }
  }
}

/// Propriedades do protótipo
Object.oCreate( Goblin, m.Humanoid );

/// Propriedades de 'content.typeset'
Object.defineProperties( Goblin.prototype.content.typeset, {
  // Raça
  race: {
    value: 'goblin', enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity.attacks'
Object.defineProperties( Goblin.prototype.content.stats.effectivity.attacks, {
  // Ataque desarmado
  unarmed: {
    value: {
      damage: 1, source: 'contusion', range: 'M1'
    },
    writable: true, enumerable: true
  }
} );
