// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Orc = function ( config ) {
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
    Object.oAssign( attributes.base, attributes.current );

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
      if( m.app.isInDevelopment ) m.oAssert( orc instanceof Orc );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = orc.content.typeset;

      /// Raça
      typeset.race = 'orc';

      /// Tamanho
      typeset.size = 'medium';

      // Atribuição de propriedades de 'content.traits'
      let traits = orc.content.traits;

      /// Inserção de características
      traits.push(
        // Adrenalina Feroz
        {
          // Nome
          name: 'savage-adrenaline',
          // Título
          title: 'Adrenalina Feroz',
          // Descrição:
          description: 'Marcadores de enfurecido de orques são removidos ao fim de turnos transitivos. Em adição, eles ganham 1 marcador de enfurecido por 5 pontos de dano que sofrerem em um mesmo combate, sejam oriundos de uma ou várias ações.',
          // Efeito
          effect: function () {}
        },
        // Disparos Poderosos
        {
          // Nome
          name: 'powerful-shots',
          // Título
          title: 'Disparos Poderosos',
          // Descrição:
          description: 'O alcance dos ataques "disparar" de fundas e arcos usados por orques aumenta em 1, até R5.',
          // Efeito
          effect: function () {}
        }
      );

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = orc.content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 42;

      /// Iniciativa
      currentAttributes.initiative = 7;

      /// Vigor
      currentAttributes.stamina = 6;

      /// Agilidade
      currentAttributes.agility = 4;

      /// Vontade
      currentAttributes.will = 4;

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = orc.content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'unarmed',
        modifier: 0,
        damage: {
          concussion: 3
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
Orc.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Orc }
} );
