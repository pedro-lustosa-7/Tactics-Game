// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Orc = function ( config ) {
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
        attributes.increase( 1, 'agility' );
        attributes.decrease( 2, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'agility' );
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

    //// Ajuste de habilidades
    for( let weapon of [ 'club', 'axe' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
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

      // Atribuição de propriedades de 'content'
      let content = orc.content;

      /// Nome da raça para renderização
      content.displayRace = 'Orque';

      // Atribuição de propriedades de 'content.titleIcon'
      let titleIcon = content.titleIcon;

      /// Nome do ícone
      titleIcon.name = 'dummy-icon';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = 'orc';

      /// Tamanho
      typeset.size = 'medium';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = content.stats.attributes;

      /// Atributos
      attributes.current.health = 42;
      attributes.current.initiative = 7;
      attributes.current.stamina = 6;
      attributes.current.agility = 4;
      attributes.current.will = 4;

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      content.stats.effectivity.natural.current = {
        // Ataques
        attacks: [ {
          name: 'unarmed',
          modifier: 0,
          damage: {
            concussion: 3
          },
          recovery: 3,
          range: 'M2'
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
Orc.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Orc }
} );
