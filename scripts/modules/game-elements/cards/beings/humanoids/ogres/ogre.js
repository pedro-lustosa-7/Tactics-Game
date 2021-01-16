// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Ogre = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas

  ///// Atributos
  attributes.current.health = 72;
  attributes.current.initiative = 3;
  attributes.current.stamina = 5;
  attributes.current.agility = 2;
  attributes.current.will = 5;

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
        attributes.increase( 'agility', 1 );
        attributes.decrease( 'will', 2 );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 'stamina', 1 );
        attributes.decrease( 'agility', 1 );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 'stamina', 1 );
        attributes.decrease( 'agility', 2 );
      }
    }

    /// Definição dos atributos de base da carta
    for( let attribute in attributes.current ) attributes.base[ attribute ] = attributes.current[ attribute ];

    // Combatividade

    /// De lutador
    for( let weapon of [ 'unarmed', 'club' ] ) fighting.weapons.melee[ weapon ] += 1;
  }
}

/// Propriedades do construtor
Object.defineProperties( Ogre, {
  // Iniciação de propriedades
  init: {
    value: function ( ogre ) {
      // Chama 'init' ascendente
      m.Humanoid.init( ogre );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( ogre instanceof Ogre );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = ogre.content.typeset;

      /// Raça
      typeset.race = 'ogre';

      // Atribuição de propriedades de 'content.stats.effectivity.attacks'
      let attacks = ogre.content.stats.effectivity.attacks;

      /// Ataque desarmado
      attacks.unarmed = {
        source: 'unarmed', damage: 4, damageType: 'contusion', range: 'M1'
      }
    }
  }
} );

/// Propriedades do protótipo
Ogre.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Ogre }
} );
