// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert(
      [ 'human', 'orc', 'elf', 'dwarf', 'halfing', 'gnome', 'goblin', 'ogre',
        'spirit', 'demon', 'angel', 'tulpa',
        'beast', 'construct', 'undead', 'elemental'
      ].includes( typeset.race )
    );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = content.displayRace();

  //// Tipagem
  for( let keyName of [ 'environment', 'size', 'activation', 'rarity' ] )
    if( typeof typeset[ keyName ] == 'function' ) typeset[ keyName ] = typeset[ keyName ]( this );

  // Superconstrutor
  m.Card.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Being, {
  // Iniciação de propriedades
  init: {
    value: function ( being ) {
      // Chama 'init' ascendente
      m.Card.init( being );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( being instanceof Being );

      // Atribuição de propriedades de 'content'
      let content = being.content;

      /// Indica se ente é biótico
      content.isBiotic = being instanceof m.Humanoid;

      /// Exibe raça do ente em formato para renderização
      content.displayRace = function () {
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
        }
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = '';

      /// Tamanho
      typeset.size = function ( being ) {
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
              return 'large';
          }
      }

      /// Ambiente
      typeset.environment = ( being ) => ![ 'spirit', 'angel', 'demon', 'tulpa' ].includes( being.content.typeset.race ) ? 'physical' : 'astral';

      /// Ativação
      typeset.activation = ( being ) => being.content.typeset.environment == 'physical' ? 'straight' : 'conjurable';

      /// Vinculamento
      typeset.attachability = [ m.CardSlot ];

      /// Vigência
      typeset.availability = 'static';

      /// Raridade
      typeset.rarity = function ( being ) {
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
          }
      }

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Atributos
      stats.attributes = {};

      /// Combatividade
      stats.combativeness = {};

      /// Efetividade
      stats.effectivity = {};

      // Atribuição de propriedades de 'content.stats.attributes'
      Object.oAssign( stats.attributes, m.attributes );

      // Atribuição de propriedades de 'content.stats.effectivity'
      let effectivity = stats.effectivity;

      /// Ataques
      effectivity.attacks = {};

      /// Defesas
      effectivity.defenses = {};

      /// Resistências
      effectivity.resistances = {};

      // Atribuição de propriedades de 'content.stats.effectivity.attacks'
      let attacks = effectivity.attacks;

      /// Ataque primário
      attacks.primary = [];

      /// Ataque secundário
      attacks.secondary = [];

      /// Ataque inicial
      attacks.base = [];

      // Atribuição de propriedades de 'content.stats.effectivity.defenses'
      let defenses = effectivity.defenses;

      /// Defesa primária
      defenses.primary = [];

      /// Defesa secundária
      defenses.secondary = [];

      /// Esquiva
      defenses.dodge = {};
    }
  }
} );

/// Propriedades do protótipo
Being.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Being }
} );
