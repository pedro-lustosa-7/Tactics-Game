// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Goblin = function ( config ) {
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
    fighting: {
      let rangedWeapons = Object.values( fighting.weapons ).filter( weapon => weapon.type == 'ranged' ).map( weapon => weapon.name );

      // Ajuste de habilidades
      for( let weapon of rangedWeapons ) fighting.decrease( 1, weapon );

      // Definição dos valores originais das habilidades de luta
      fighting.setBaseSkill();
    }
  }
}

/// Propriedades do construtor
Object.defineProperties( Goblin, {
  // Iniciação de propriedades
  init: {
    value: function ( goblin ) {
      // Chama 'init' ascendente
      m.Humanoid.init( goblin );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( goblin instanceof Goblin );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = goblin.content.typeset;

      /// Raça
      typeset.race = 'goblin';

      /// Tamanho
      typeset.size = 'small';

      // Atribuição de propriedades de 'content.traits'
      let traits = goblin.content.traits;

      /// Inserção de características
      traits.push(
        // Emboscada Oportuna
        {
          // Nome
          name: 'timely-ambush',
          // Título
          title: 'Emboscada Oportuna',
          // Descrição:
          description: 'Em combates, quando o fluxo chega ao segmento de preparo de um goblin suspenso, este gera e se vincula à ação "mobilizar", acionável durante o resto do combate atual e enquanto: com cometimento livre; mirando uma zona de engajamento existente.',
          // Efeito
          effect: function () {}
        },
        // Movimentação Matreira
        {
          // Nome
          name: 'slippery-retreat',
          // Título
          title: 'Recuo Matreiro',
          // Descrição:
          description: 'A ação "desengajar" de goblines é livre e pode mirar o rol do acionante, para o suspender.',
          // Efeito
          effect: function () {}
        }
      );

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = goblin.content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 16;

      /// Iniciativa
      currentAttributes.initiative = 8;

      /// Vigor
      currentAttributes.stamina = 4;

      /// Agilidade
      currentAttributes.agility = 6;

      /// Vontade
      currentAttributes.will = 3;

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = goblin.content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'unarmed',
        modifier: 0,
        damage: {
          concussion: 1
        },
        recovery: 3,
        range: 'M1'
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
Goblin.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Goblin }
} );
