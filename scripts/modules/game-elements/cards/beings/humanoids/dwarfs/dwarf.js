// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Dwarf = function ( config ) {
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
        attributes.decrease( 1, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 1, 'will' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 2, 'stamina' );
        attributes.decrease( 2, 'agility' );
      }
    }

    /// Definição dos atributos de base da carta
    for( let attribute in attributes.current ) attributes.base[ attribute ] = attributes.current[ attribute ];

    // Combatividade

    /// De lutador
    for( let weapon of [ 'spear', 'shield' ] ) fighting.weapons.melee[ weapon ] += 1;
  }
}

/// Propriedades do construtor
Object.defineProperties( Dwarf, {
  // Iniciação de propriedades
  init: {
    value: function ( dwarf ) {
      // Chama 'init' ascendente
      m.Humanoid.init( dwarf );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( dwarf instanceof Dwarf );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = dwarf.content.typeset;

      /// Raça
      typeset.race = 'dwarf';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = dwarf.content.stats.attributes;

      attributes.current.health = 40;
      attributes.current.initiative = 4;
      attributes.current.stamina = 10;
      attributes.current.agility = 4;
      attributes.current.will = 7;

      // Atribuição de propriedades de 'content.stats.effectivity.attacks'
      let attacks = dwarf.content.stats.effectivity.attacks;

      /// Ataque inicial
      attacks.base = [ {
        name: 'unarmed',
        damage: {
          concussion: 2
        },
        range: 'M2'
      } ];

      // Atribuição de propriedades de 'content.stats.effectivity.resistances'
      let resistances = dwarf.content.stats.effectivity.resistances;

      /// Resistência mágica
      resistances.magic = 2;
    }
  }
} );

/// Propriedades do protótipo
Dwarf.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Dwarf }
} );
