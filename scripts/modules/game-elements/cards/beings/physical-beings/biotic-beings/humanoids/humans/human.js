// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Human = function ( config ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this,
      { attributes } = stats;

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
    Object.oAssign( attributes.base, attributes.current );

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

      // Atribuição de propriedades de 'content.traits'
      let traits = human.content.traits;

      /// Inserção de características
      traits.push(
        // Mistura Social
        {
          // Nome
          name: 'social-mixing',
          // Título
          title: 'Mistura Social',
          // Descrição:
          description: 'Em escopos de comando, o máximo de humanos comandáveis, quando não [nulo/infinito], aumenta em 1 para cada outra raça comandável cuja quantidade atual de criaturas no baralho esteja acima da mínima por 1, 3 e 5.',
          // Efeito
          effect: function () {}
        },
        // Adaptabilidade Tática
        {
          // Nome
          name: 'tactical-adaptability',
          // Título
          title: 'Adaptabilidade Tática',
          // Descrição:
          description: 'Em cada paridade de remobilizações, as 2 primeiras ações cometidas via humanos são livres.',
          // Efeito
          effect: function () {}
        }
      );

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

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = human.content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'unarmed',
        modifier: 0,
        damage: {
          concussion: 2
        },
        recovery: 3,
        range: 'M2'
      } );

      /// Defesas
      currentNaturalManeuvers.defenses.push( {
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
