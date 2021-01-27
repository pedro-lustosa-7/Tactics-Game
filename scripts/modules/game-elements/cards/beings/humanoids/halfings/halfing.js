// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Halfing = function ( config ) {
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
        attributes.decrease( 1, 'agility' );
        attributes.decrease( 1, 'will' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 2, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
    }

    /// Definição dos atributos originais da carta
    Object.oAssign( attributes.base, attributes.current );

    // Combatividade

    /// De lutador
    for( let weapon of [ 'sling', 'crossbow' ] ) fighting.weapons.ranged[ weapon ] += 1;
  }
}

/// Propriedades do construtor
Object.defineProperties( Halfing, {
  // Iniciação de propriedades
  init: {
    value: function ( halfing ) {
      // Chama 'init' ascendente
      m.Humanoid.init( halfing );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( halfing instanceof Halfing );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = halfing.content.typeset;

      /// Raça
      typeset.race = 'halfing';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = halfing.content.stats.attributes;

      /// Atributos
      attributes.current.health = 18;
      attributes.current.initiative = 6;
      attributes.current.stamina = 3;
      attributes.current.agility = 8;
      attributes.current.will = 4;

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      halfing.content.stats.effectivity.natural.current = {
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
Halfing.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Halfing }
} );
