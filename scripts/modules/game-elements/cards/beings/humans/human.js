// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Human = function ( config ) {
  // Validação

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let [ role, experience ] = [ this.content.typeset.role, this.content.typeset.experience ];

    // Tipo do cargo
    role.type =
      ( function () {
        switch( role.name ) {
          case 'swordman':
          case 'maceman':
          case 'axeman':
          case 'spearman':
            return 'melee';
          case 'slinger':
          case 'bowman':
          case 'crossbowman':
            return 'ranged';
          case 'theurgist':
          case 'warlock':
          case 'wizard':
          case 'sorcerer':
            return 'magical';
          default:
            throw new Error( 'Invalid value for content.typeset.role.name' );
        }
      } )();

    // Nível de experiência
    if( !experience.level ) experience.level =
      ( function () {
        switch( experience.status ) {
          case 'rookie':
          case 'novice':
            return 1;
          case 'regular':
          case 'disciple':
            return 2;
          case 'veteran':
          case 'adept':
            return 3;
          case 'elite':
          case 'master':
            return 4;
          default:
            throw new Error( 'Invalid value for content.typeset.experience.status' );
        }
      } )();
  }

  //// Estatísticas
  { let attributes = this.content.stats.attributes;

    // Atributos
    attributes.health = 36;
    attributes.initiative = 5;
    attributes.stamina = 5;
    attributes.agility = 5;
    attributes.will = 5;
  }

  // Superconstrutor
  m.Being.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ attributes, roleType, fighting ] = [ this.content.stats.attributes, this.content.typeset.role.type, this.content.stats.combativeness.fighting ];

    // Atributos
    switch( this.content.typeset.experience.level ) {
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
Human.prototype = Object.create( m.Being.prototype, {
  // Construtor
  constructor: {
    value: Human, enumerable: true
  }
} );

/// Propriedades de 'content.typeset'
Object.defineProperties( Human.prototype.content.typeset, {
  // Raça
  race: {
    value: 'human', enumerable: true
  },
  // Cargo
  role: {
    value: {}, enumerable: true
  },
  // Experiência
  experience: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( Human.prototype.content.stats.combativeness, {
  // Habilidade de luta
  fighting: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity.attacks'
Object.defineProperties( Human.prototype.content.stats.effectivity.attacks, {
  // Ataque desarmado
  unarmed: {
    value: {
      damage: 2, source: 'contusion', range: 'M1'
    },
    enumerable: true
  }
} );
