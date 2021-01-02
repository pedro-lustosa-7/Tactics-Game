// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config ) {
  // Identificadores


  // Validação


  // Atribuição de propriedades pré-superconstrutor

  /// Geral
  this.isBiotic = this.isBiotic( this );

  /// Conteúdo

  //// Subtítulo
  this.content.subtitle = this.displayRace();

  //// Tipagem
  { let typeset = this.content.typeset;

    for( let keyName of [ 'environment', 'activation', 'size', 'range' ] )
      if( typeof typeset[ keyName ] == 'function' ) typeset[ keyName ] = typeset[ keyName ]( this );
  }

  //// Estatísticas
  { let stats = this.content.stats;

    // De lutador
    if( stats.fighting ) Object.assign( stats.fighting, m.fighter );
  }

  // Superconstrutor
  m.Card.call( this, config );
}

/// Propriedades do protótipo
Being.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: {
    value: Being, enumerable: true
  },
  // Define se ente é biótico
  isBiotic: {
    value: ( being ) => [ 'human', 'orc', 'elf', 'dwarf', 'halfing', 'gnome', 'goblin', 'ogre' ].includes( being.content.typeset.race ),
    writable: true, enumerable: true
  },
  // Exibe raça do ente em formato para renderização
  displayRace: {
    value: function () {
      switch( this.content.typeset.race ) {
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
Object.defineProperties( m.Being.prototype.content.typeset, {
  // Raça
  race: {
    value: '', writable: true, enumerable: true
  },
  // Ambiente
  environment: {
    value: ( being ) => ![ 'spirit', 'angel', 'demon', 'tulpa' ].includes( being.content.typeset.race ) ? 'physical' : 'astral',
    writable: true, enumerable: true
  },
  // Ativação
  activation: {
    value: ( being ) => ![ 'spirit', 'angel', 'demon', 'tulpa' ].includes( being.content.typeset.race ) ? 'straight' : 'conjurable',
    writable: true, enumerable: true
  },
  // Tamanho
  size: {
    value: function (being) {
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
  // Vigência
  availability: {
    value: 'static', enumerable: true
  },
  // Alcance
  range: {
    value: ( being ) => ![ 'spirit', 'angel', 'demon', 'tulpa' ].includes( being.content.typeset.race ) ? 'M1' : 'G1',
    writable: true, enumerable: true
  }
} );
