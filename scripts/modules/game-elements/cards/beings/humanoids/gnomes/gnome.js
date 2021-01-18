// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gnome = function ( config ) {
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
        attributes.decrease( 1, 'will' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 2, 'stamina' );
        attributes.decrease( 2, 'agility' );
        attributes.increase( 1, 'will' );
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

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = gnome.content.stats.attributes;

      /// Atributos
      attributes.current.health = 21;
      attributes.current.initiative = 6;
      attributes.current.stamina = 8;
      attributes.current.agility = 5;
      attributes.current.will = 8;

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = gnome.content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};

      // Atribuição de propriedades de 'content.stats.effectivity.attacks'
      let attacks = gnome.content.stats.effectivity.attacks;

      /// Ataque inicial
      attacks.base = [ {
        name: 'unarmed',
        damage: {
          concussion: 1
        },
        range: 'M1'
      } ];
    }
  }
} );

/// Propriedades do protótipo
Gnome.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Gnome }
} );
