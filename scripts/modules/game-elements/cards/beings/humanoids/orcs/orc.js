// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Orc = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas

  ///// Atributos
  attributes.current.health = 42;
  attributes.current.initiative = 7;
  attributes.current.stamina = 6;
  attributes.current.agility = 4;
  attributes.current.will = 4;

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
        attributes.decrease( 'agility', 1 );
        attributes.decrease( 'will', 1 );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 'stamina', 2 );
        attributes.decrease( 'agility', 2 );
        attributes.increase( 'will', 1 );
      }
    }

    /// Definição dos atributos de base da carta
    for( let attribute in attributes.current ) attributes.base[ attribute ] = attributes.current[ attribute ];

    // Combatividade

    /// De lutador
    for( let weapon of [ 'club', 'axe' ] ) fighting.weapons.melee[ weapon ] += 1;
  }
}

/// Propriedades do construtor
Object.defineProperties( Orc, {
  // Iniciação de propriedades
  init: {
    value: function ( orc ) {
      // Chama 'init' ascendente
      m.Humanoid.init( orc );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( orc instanceof Orc );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = orc.content.typeset;

      /// Raça
      typeset.race = 'orc';

      // Atribuição de propriedades de 'content.stats.effectivity.attacks'
      let attacks = orc.content.stats.effectivity.attacks;

      /// Ataque desarmado
      attacks.unarmed = {
        source: 'unarmed', damage: 3, damageType: 'contusion', range: 'M1'
      }
    }
  }
} );

/// Propriedades do protótipo
Orc.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Orc }
} );
