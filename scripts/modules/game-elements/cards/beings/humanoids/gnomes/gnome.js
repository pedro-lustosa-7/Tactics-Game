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
  { let [ roleType, fighting, channeling ] = [ typeset.role.type, stats.combativeness.fighting, stats.combativeness.channeling ];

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

    /// Definição dos valores originais dos atributos
    attributes.setBaseValues();

    // Combatividade

    /// De lutador
    { let meleeWeapons = Object.values( fighting.weapons ).filter( weapon => weapon.type == 'melee' ).map( weapon => weapon.name );

      // Ajuste de habilidades
      for( let weapon of meleeWeapons ) fighting.decrease( 1, weapon );

      // Definição dos valores originais das habilidades de luta
      fighting.setBaseSkill();
    }

    /// De canalizador
    { let paths = stats.combativeness.channeling.paths;

      // Ajuste de habilidades
      [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 1 ];

      // Definição dos valores originais das habilidades de canalização
      channeling.setBaseSkill();

      // Para lutadores, define configurações finais de canalização
      if( roleType != 'magical' ) channeling.close();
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

      /// Tamanho
      typeset.size = 'small';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = gnome.content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 21;

      /// Iniciativa
      currentAttributes.initiative = 6;

      /// Vigor
      currentAttributes.stamina = 8;

      /// Agilidade
      currentAttributes.agility = 5;

      /// Vontade
      currentAttributes.will = 8;

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = gnome.content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      gnome.content.stats.effectivity.natural.current = {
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
        resistances: {
          // Físicas
          concussion: 0, pierce: 0, slash: 0,
          // Energéticas
          fire: 0, shock: 0, mana: 0,
          // Astrais
          ether: 0
        }
      }
    }
  }
} );

/// Propriedades do protótipo
Gnome.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Gnome }
} );
