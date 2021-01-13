// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( typeset.race );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Geral
  content.isBiotic = content.isBiotic( this );

  /// Conteúdo

  //// Subtítulo
  content.subtitle = content.displayRace();

  //// Tipagem
  for( let keyName of [ 'environment', 'size', 'activation', 'rarity' ] )
    if( typeof typeset[ keyName ] == 'function' ) typeset[ keyName ] = typeset[ keyName ]( this );

  // Superconstrutor
  m.Card.call( this, config );
}

/// Propriedades do protótipo
Object.oCreate( Being, m.Card );

/// Propriedades de 'content'
Object.defineProperties( Being.prototype.content, {
  // Define se ente é biótico
  isBiotic: {
    value: ( being ) => being instanceof m.Humanoid,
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
      if( being.content.typeset.environment == 'astral' ) return null;

      if( being instanceof m.Humanoid )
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
            throw new Error( 'Invalid value for content.typeset.race' );;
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
  // Vinculamento
  attachability: {
    value: [ 'slot' ], writable: true, enumerable: true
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

      if( being instanceof m.Humanoid )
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

/// Propriedades de 'content.stats.attributes'
Object.defineProperties( Being.prototype.content.stats.attributes, {
  // Atributos iniciais
  base: {
    value: {}, writable: true, enumerable: true
  },
  // Atributos atuais
  current: {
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
