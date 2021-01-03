// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config ) {
  // Validação

  // Atribuição de propriedades pré-superconstrutor

  /// Geral
  if( typeof this.content.isBiotic == 'function' )  this.content.isBiotic = this.content.isBiotic( this );

  /// Conteúdo

  //// Subtítulo
  this.content.subtitle = this.content.displayRace();

  //// Tipagem
  { let typeset = this.content.typeset;

    for( let keyName of [ 'size', 'environment', 'activation', 'rarity' ] )
      if( typeof typeset[ keyName ] == 'function' ) typeset[ keyName ] = typeset[ keyName ]( this );
  }

  //// Estatísticas
  { let [ attributes, roleType, combativeness ] = [ this.content.stats.attributes, this.content.typeset.role.type, this.content.stats.combativeness ];

    // Atributos
    switch( this.content.typeset.experience.level ) {
      case 0:
        attributes.health = Math.round( attributes.health * .9 );
        for( let attribute of [ 'initiative', 'stamina', 'agility', 'will' ] ) attributes[attribute] -= 2;
        break;
      case 1:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'initiative', 'will' ] ) attributes[attribute] -= 2;
        }
        else if( roleType == 'ranged' ) {
          attributes.health = Math.round( attributes.health * .95 );
          for( let attribute of [ 'initiative', 'stamina', 'agility', 'will' ] ) attributes[attribute] -= 1;
        }
        else if( roleType == 'magical' ) {
          attributes.health = Math.round( attributes.health * .9 );
          for( let attribute of [ 'stamina', 'agility' ] ) attributes[attribute] -= 2;
        }
        break;
      case 2:
        if( roleType == 'melee' ) {
          attributes.health = Math.round( attributes.health * 1.05 );
          attributes.initiative -= 1;
        }
        else if( roleType == 'magical' ) {
          attributes.health = Math.round( attributes.health * .95 );
          attributes.initiative += 1;
        }
        break;
      case 3:
        if( roleType == 'melee' ) {
          attributes.health = Math.round( attributes.health * 1.05 );
        }
        else if( roleType == 'ranged' ) {
          attributes.initiative += 1;
        }
        else if( roleType == 'magical' ) {
          attributes.health = Math.round( attributes.health * .95 );
          attributes.initiative += 2;
        }
        break;
      case 4:
        if( roleType == 'melee' ) {
          attributes.health = Math.round( attributes.health * 1.1 );
          for( let attribute of [ 'stamina', 'agility' ] ) attributes[attribute] += 2;
        }
        else if( roleType == 'ranged' ) {
          attributes.health = Math.round( attributes.health * 1.05 );
          for( let attribute of [ 'initiative', 'stamina', 'agility', 'will' ] ) attributes[attribute] += 1;
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'initiative', 'will' ] ) attributes[attribute] += 2;
        }
        break;
      default:
        throw new Error( 'Invalid value for content.typeset.experience.level' );
    }

    // Combatividade

    /// De lutador
    if( combativeness.fighting ) Object.assign( combativeness.fighting, m.fighter );

    /// De canalizador
    if( combativeness.channeling ) Object.assign( combativeness.channeling, m.channeler );
  }

  // Superconstrutor
  m.Card.call( this, config );
}

/// Propriedades do protótipo
Being.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: {
    value: Being, enumerable: true
  }
} );

/// Propriedades de 'content'
Object.defineProperties( Being.prototype.content, {
  // Define se ente é biótico
  isBiotic: {
    value: ( being ) => [ 'human', 'orc', 'elf', 'dwarf', 'halfing', 'gnome', 'goblin', 'ogre' ].includes( being.content.typeset.race ),
    writable: true, enumerable: true
  },
  // Exibe raça do ente em formato para renderização
  displayRace: {
    value: function () {
      switch( this.typeset.race ) {
        case 'human':
          return 'Humano';
        case 'orc':
          return 'Orque';
        case 'elf':
          return 'Elfo';
        case 'dwarf':
          return 'Anão';
        case 'halfing':
          return 'Halfing';
        case 'gnome':
          return 'Gnomo';
        case 'goblin':
          return 'Goblin';
        case 'ogre':
          return 'Ogro';
        case 'spirit':
          return 'Espírito';
        case 'angel':
          return 'Anjo';
        case 'demon':
          return 'Demônio';
        case 'tulpa':
          return 'Tulpa';
        default:
          return 'Ente';
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset'
Object.defineProperties( Being.prototype.content.typeset, {
  // Raça
  race: {
    value: '', writable: true, enumerable: true
  },
  // Tamanho
  size: {
    value: function ( being ) {
      switch( being.content.typeset.race ) {
        case 'halfing':
        case 'gnome':
        case 'goblin':
          return 'small';
        case 'human':
        case 'orc':
        case 'elf':
        case 'dwarf':
          return 'medium';
        case 'ogre':
          return 'large'
        default:
          return null;
      }
    },
    writable: true, enumerable: true
  },
  // Ambiente
  environment: {
    value: ( being ) => ![ 'spirit', 'angel', 'demon', 'tulpa' ].includes( being.content.typeset.race ) ? 'physical' : 'astral',
    writable: true, enumerable: true
  },
  // Ativação
  activation: {
    value: ( being ) => being.content.typeset.environment == 'physical' ? 'straight' : 'conjurable',
    writable: true, enumerable: true
  },
  // Vigência
  availability: {
    value: 'static', enumerable: true
  },
  // Raridade
  rarity: {
    value: function ( being ) {
      switch ( being.content.typeset.experience.level ) {
        case 1:
          return 'common';
        case 2:
          return 'uncommon';
        case 3:
          return 'rare';
        case 4:
          return 'unique';
        default:
          return 'trivial';
      }
    },
    writable: true, enumerable: true
  }
} );

/// Propriedades de 'content.stats'
Object.defineProperties( Being.prototype.content.stats, {
  // Atributos
  attributes: {
    value: {}, enumerable: true
  },
  // Combatividade
  combativeness: {
    value: {}, enumerable: true
  },
  // Efetividade
  effectivity: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity'
Object.defineProperties( Being.prototype.content.stats.effectivity, {
  // Ataques
  attacks: {
    value: {}, enumerable: true
  },
  // Defesas
  defenses: {
    value: {}, enumerable: true
  },
  // Resistências
  resistances: {
    value: {}, enumerable: true
  }
} );
