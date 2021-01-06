// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  m.oAssert( typeset.race );

  // Atribuição de propriedades pré-superconstrutor

  /// Geral
  content.isBiotic = content.isBiotic( this );

  /// Conteúdo

  //// Subtítulo
  content.subtitle = content.displayRace();

  //// Tipagem
  for( let keyName of [ 'size', 'environment', 'activation', 'rarity' ] )
    if( typeof typeset[ keyName ] == 'function' ) typeset[ keyName ] = typeset[ keyName ]( this );

  //// Estatísticas
  { let [ attributes, roleType, combativeness ] = [ stats.attributes, typeset.role.type, stats.combativeness ];

    // Atributos
    switch( typeset.experience.level ) {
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
Object.oCreate( Being, m.Card );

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
      if( being.content.stats.command ) return 'unique';

      if( being.content.typeset.environment == 'astral' )
        switch( being.content.typeset.race ) {
          case 'tulpa':
            return 'common';
          case 'spirit':
            return 'uncommon';
          case 'demon':
            return 'rare';
          case 'angel':
            return 'unique';
          default:
            return null;
        }

      if( being.content.isBiotic )
        switch( being.content.typeset.experience.level ) {
          case 1:
            return 'common';
          case 2:
            return 'uncommon';
          case 3:
            return 'rare';
          case 4:
            return 'unique';
          default:
            return null;
        }
    },
    writable: true, enumerable: true
  }
} );

/// Propriedades de 'content.stats'
Object.defineProperties( Being.prototype.content.stats, {
  // Atributos
  attributes: {
    value: {}, writable: true, enumerable: true
  },
  // Combatividade
  combativeness: {
    value: {}, writable: true, enumerable: true
  },
  // Efetividade
  effectivity: {
    value: {}, writable: true, enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity'
Object.defineProperties( Being.prototype.content.stats.effectivity, {
  // Ataques
  attacks: {
    value: {}, writable: true, enumerable: true
  },
  // Defesas
  defenses: {
    value: {}, writable: true, enumerable: true
  },
  // Resistências
  resistances: {
    value: {}, writable: true, enumerable: true
  }
} );
