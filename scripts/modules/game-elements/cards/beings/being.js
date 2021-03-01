// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( content.displayRace );
    m.oAssert( [
      'human', 'orc', 'elf', 'dwarf', 'halfing', 'gnome', 'goblin', 'ogre', 'beast', 'construct', 'undead', 'elemental', 'spirit', 'demon', 'angel', 'tulpa'
    ].includes( typeset.race ) );

    // Caso ente seja um comandante
    if( stats.command ) {
      m.oAssert( stats.command.total );
      m.oAssert( Object.keys( stats.command ).every( key => [ 'race', 'role', 'experience', 'total' ].includes( key ) ) );
    }
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = content.displayRace;

  //// Tipagem
  for( let keyName of [ 'environment', 'rarity' ] ) typeset[ keyName ] = typeset[ keyName ]( this );

  //// Estatísticas
  { let effectivity = stats.effectivity;

    // Efetividade

    /// Primária
    Object.assign( effectivity.primary, effectivity.natural.current );

    /// Natural
    Object.oAssign( effectivity.natural.base, effectivity.natural.current );
  }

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

      // Atribuição de propriedades iniciais

      /// Indica se ente é biótico
      being.isBiotic = being instanceof m.Humanoid;

      // Atribuição de propriedades de 'content'
      let content = being.content;

      /// Nome da raça para renderização
      content.displayRace = '';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Ambiente
      typeset.environment = ( being ) => ![ 'spirit', 'angel', 'demon', 'tulpa' ].includes( being.content.typeset.race ) ? 'physical' : 'astral';

      /// Vinculamento
      typeset.attachability = [ m.CardSlot ];

      /// Uso
      typeset.usage = 'static';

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

      /// Raça
      typeset.race = '';

      /// Tamanho
      typeset.size = null;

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

      /// Primária
      effectivity.primary = {};

      /// Secundária
      effectivity.secondary = {};

      /// Natural
      effectivity.natural = {};

      // Atribuição de propriedades de 'content.stats.effectivity.natural'
      let natural = effectivity.natural;

      /// Original
      natural.base = {};

      /// Atual
      natural.current = {};
    }
  }
} );

/// Propriedades do protótipo
Being.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Being }
} );
