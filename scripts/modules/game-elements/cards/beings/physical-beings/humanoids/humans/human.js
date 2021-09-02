// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Human = function ( config ) {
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

    //// Ajuste de habilidades
    for( let weapon of [ 'sword', 'shield' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
  }
}

/// Propriedades do construtor
Object.defineProperties( Human, {
  // Iniciação de propriedades
  init: {
    value: function ( human ) {
      // Chama 'init' ascendente
      m.Humanoid.init( human );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( human instanceof Human );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = human.content.typeset;

      /// Raça
      typeset.race = 'human';

      /// Tamanho
      typeset.size = 'medium';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = human.content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 36;

      /// Iniciativa
      currentAttributes.initiative = 5;

      /// Vigor
      currentAttributes.stamina = 5;

      /// Agilidade
      currentAttributes.agility = 5;

      /// Vontade
      currentAttributes.will = 5;

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      let currentNaturalEffectivity = human.content.stats.effectivity.natural.current;

      /// Ataques
      currentNaturalEffectivity.attacks.push( {
        name: 'unarmed',
        modifier: 0,
        damage: {
          concussion: 2
        },
        recovery: 3,
        range: 'M2'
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
Human.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Human }
} );
