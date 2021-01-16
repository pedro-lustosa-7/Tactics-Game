// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Human = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas

  ///// Atributos
  attributes.current.health = 36;
  attributes.current.initiative = 5;
  attributes.current.stamina = 5;
  attributes.current.agility = 5;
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
        attributes.increase( 'stamina', 1 );
        attributes.decrease( 'will', 2 );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 'stamina', 1 );
        attributes.decrease( 'agility', 1 );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 'stamina', 2 );
        attributes.decrease( 'agility', 1 );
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

      // Atribuição de propriedades de 'content.stats.effectivity.attacks'
      let attacks = human.content.stats.effectivity.attacks;

      /// Ataque desarmado
      attacks.unarmed = {
        source: 'unarmed', damage: 2, damageType: 'contusion', range: 'M1'
      }
    }
  }
} );

/// Propriedades do protótipo
Human.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Human }
} );
