// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Ogre = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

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
        attributes.increase( 1, 'agility' );
        attributes.decrease( 2, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 2, 'agility' );
      }
    }

    /// Definição dos valores originais dos atributos
    attributes.setBaseValues();

    // Combatividade

    /// De lutador

    //// Ajuste de habilidades
    for( let weapon of [ 'unarmed', 'club' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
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

      // Atribuição de propriedades de 'content'
      let content = ogre.content;

      /// Nome da raça para renderização
      content.displayRace = 'Ogro';

      // Atribuição de propriedades de 'content.titleIcon'
      let titleIcon = content.titleIcon;

      /// Nome do ícone
      titleIcon.name = 'dummy-icon';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = 'ogre';

      /// Tamanho
      typeset.size = 'large';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = content.stats.attributes;

      /// Atributos
      attributes.current.health = 56;
      attributes.current.initiative = 3;
      attributes.current.stamina = 5;
      attributes.current.agility = 2;
      attributes.current.will = 5;

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      content.stats.effectivity.natural.current = {
        // Ataques
        attacks: [ {
          name: 'unarmed',
          modifier: 0,
          damage: {
            concussion: 3
          },
          recovery: 3,
          range: 'M3'
        } ],
        // Defesas
        defenses: [ {
          name: 'dodge',
          modifier: 0,
          recovery: 3,
        } ],
        // Resistências
        resistances: {}
      }
    }
  }
} );

/// Propriedades do protótipo
Ogre.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Ogre }
} );
