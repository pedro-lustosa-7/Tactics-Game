// Módulos
import * as m from '../../../../../../modules.js';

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

    /// Definição dos atributos de base da carta
    for( let attribute in attributes.current ) attributes.base[ attribute ] = attributes.current[ attribute ];

    // Combatividade

    /// De lutador
    for( let weapon of [ 'sword', 'shield' ] ) fighting.weapons.melee[ weapon ] += 1;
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
      if( m.gameWindow.developmentEnv ) m.oAssert( human instanceof Human );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = human.content.typeset;

      /// Raça
      typeset.race = 'human';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = human.content.stats.attributes;

      /// Atributos
      attributes.current.health = 36;
      attributes.current.initiative = 5;
      attributes.current.stamina = 5;
      attributes.current.agility = 5;
      attributes.current.will = 5;

      // Atribuição de propriedades de 'content.stats.effectivity.attacks'
      let attacks = human.content.stats.effectivity.attacks;

      /// Ataque inicial
      attacks.base = [ {
        name: 'unarmed',
        damage: {
          concussion: 2
        },
        range: 'M2'
      } ];
    }
  }
} );

/// Propriedades do protótipo
Human.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Human }
} );
