// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Dwarf = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas

    ///// Atributos
    attributes.current.health = 40;
    attributes.current.initiative = 4;
    attributes.current.stamina = 10;
    attributes.current.agility = 4;
    attributes.current.will = 7;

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
        attributes.decrease( 'will', 1 );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 'stamina', 1 );
        attributes.decrease( 'will', 1 );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 'stamina', 2 );
        attributes.decrease( 'agility', 2 );
      }
    }

    /// Definição dos atributos de base da carta
    for( let attribute in attributes.current ) attributes.base[ attribute ] = attributes.current[ attribute ];

    // Combatividade

    /// De lutador
    for( let weapon of [ 'spear', 'shield' ] ) fighting.weapons.melee[ weapon ] += 1;
  }
}

/// Propriedades do protótipo
Object.oCreate( Dwarf, m.Humanoid );

/// Propriedades de 'content.typeset'
Object.defineProperties( Dwarf.prototype.content.typeset, {
  // Raça
  race: {
    value: 'dwarf', enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity.attacks'
Object.defineProperties( Dwarf.prototype.content.stats.effectivity.attacks, {
  // Ataque desarmado
  unarmed: {
    value: {
      source: 'unarmed', damage: 2, damageType: 'contusion', range: 'M1'
    },
    writable: true, enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity.resistances'
Object.defineProperties( Dwarf.prototype.content.stats.effectivity.resistances, {
  // Resistência mágica
  magic: {
    value: 2, writable: true, enumerable: true
  }
} );
