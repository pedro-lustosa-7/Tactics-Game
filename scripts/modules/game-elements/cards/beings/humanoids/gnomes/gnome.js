// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gnome = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas

  ///// Atributos
  attributes.current.health = 21;
  attributes.current.initiative = 6;
  attributes.current.stamina = 8;
  attributes.current.agility = 5;
  attributes.current.will = 8;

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
    { let meleeWeapons = fighting.weapons.melee;

      for( let weapon in meleeWeapons ) meleeWeapons[ weapon ] = Math.max( meleeWeapons[ weapon ] - 1, 1 );
    }

    /// De canalizador
    { let arcana = this.content.stats.combativeness.channeling.arcana;

      arcana.voth = +1;
    }
  }
}

/// Propriedades do construtor
Object.defineProperties( Gnome, {
  // Iniciação de propriedades
  init: {
    value: function ( gnome ) {
      // Chama 'init' ascendente
      m.Humanoid.init( gnome );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( gnome instanceof Gnome );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = gnome.content.typeset;

      /// Raça
      typeset.race = 'gnome';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = gnome.content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};

      // Atribuição de propriedades de 'content.stats.effectivity.attacks'
      let attacks = gnome.content.stats.effectivity.attacks;

      /// Ataque desarmado
      attacks.unarmed = {
        source: 'unarmed', damage: 1, damageType: 'contusion', range: 'M1'
      }
    }
  }
} );

/// Propriedades do protótipo
Gnome.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Gnome }
} );
