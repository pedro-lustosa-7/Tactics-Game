// Módulos
import * as m from '../../../../../../../modules.js';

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
  stats: {
    let [ roleType, fighting ] = [ typeset.role.type, stats.combativeness.fighting ];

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
    fighting: {
      let rangedWeapons = Object.values( fighting.weapons ).filter( weapon => weapon.type == 'ranged' ).map( weapon => weapon.name );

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
      if( m.app.isInDevelopment ) m.oAssert( goblin instanceof Goblin );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = goblin.content.typeset;

      /// Raça
      typeset.race = 'goblin';

      /// Tamanho
      typeset.size = 'small';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = goblin.content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 16;

      /// Iniciativa
      currentAttributes.initiative = 8;

      /// Vigor
      currentAttributes.stamina = 5;

      /// Agilidade
      currentAttributes.agility = 6;

      /// Vontade
      currentAttributes.will = 3;

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      let currentNaturalEffectivity = goblin.content.stats.effectivity.natural.current;

      /// Ataques
      currentNaturalEffectivity.attacks.push( {
        name: 'unarmed',
        modifier: 0,
        damage: {
          concussion: 1
        },
        recovery: 3,
        range: 'M1'
      } );

      /// Defesas
      currentNaturalEffectivity.defenses.push( {
        name: 'dodge',
        modifier: 0,
        recovery: 3
      } );
    }
  }
} );

/// Propriedades do protótipo
Goblin.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Goblin }
} );
