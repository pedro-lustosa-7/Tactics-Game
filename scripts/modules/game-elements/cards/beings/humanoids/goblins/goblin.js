// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Goblin = function ( config ) {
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
        attributes.increase( 1, 'stamina' );
        attributes.decrease( 2, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 2, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
    }

    /// Definição dos valores originais dos atributos
    attributes.setBaseValues();

    // Combatividade

    /// De lutador
    { let rangedWeapons = Object.values( fighting.weapons ).filter( weapon => weapon.type == 'ranged' ).map( weapon => weapon.name );

      // Ajuste de habilidades
      for( let weapon of rangedWeapons ) fighting.decrease( 1, weapon );

      // Definição dos valores originais das habilidades de luta
      fighting.setBaseSkill();
    }
  }
}

/// Propriedades do construtor
Object.defineProperties( Goblin, {
  // Iniciação de propriedades
  init: {
    value: function ( goblin ) {
      // Chama 'init' ascendente
      m.Humanoid.init( goblin );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( goblin instanceof Goblin );

      // Atribuição de propriedades de 'content'
      let content = goblin.content;

      /// Nome da raça para renderização
      content.displayRace = 'Goblin';

      // Atribuição de propriedades de 'content.titleIcon'
      let titleIcon = content.titleIcon;

      /// Nome do ícone
      titleIcon.name = 'dummy-icon';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = 'goblin';

      /// Tamanho
      typeset.size = 'small';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = content.stats.attributes;

      /// Atributos
      attributes.current.health = 16;
      attributes.current.initiative = 8;
      attributes.current.stamina = 4;
      attributes.current.agility = 6;
      attributes.current.will = 3;

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      content.stats.effectivity.natural.current = {
        // Ataques
        attacks: [ {
          name: 'unarmed',
          modifier: 0,
          damage: {
            concussion: 1
          },
          recovery: 3,
          range: 'M1'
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
Goblin.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Goblin }
} );
