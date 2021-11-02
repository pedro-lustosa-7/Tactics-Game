// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Ogre = function ( config ) {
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
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 2, 'agility' );
      }
    }

    /// Definição dos valores originais dos atributos
    Object.oAssign( attributes.base, attributes.current );

    // Combatividade

    /// De lutador

    //// Ajuste de habilidades
    for( let weapon of [ 'unarmed', 'club' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
  }
}

/// Propriedades do construtor
Object.defineProperties( Ogre, {
  // Iniciação de propriedades
  init: {
    value: function ( ogre ) {
      // Chama 'init' ascendente
      m.Humanoid.init( ogre );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( ogre instanceof Ogre );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = ogre.content.typeset;

      /// Raça
      typeset.race = 'ogre';

      /// Tamanho
      typeset.size = 'large';

      // Atribuição de propriedades de 'content.traits'
      let traits = ogre.content.traits;

      /// Inserção de características
      traits.push(
        // Caminhada Lenta
        {
          // Nome
          name: 'slow-pace',
          // Título
          title: 'Caminhada Lenta',
          // Descrição:
          description: 'As ações "engajar" e "desengajar" de ogros são plenas.',
          // Efeito
          effect: function () {}
        },
        // Afã Combativo
        {
          // Nome
          name: 'fighting-eagerness',
          // Título
          title: 'Afã Combativo',
          // Descrição:
          description: 'Cada ogro em uma zona de engajamento ganha 1 ataque de oportunidade por ação ["engajar"/"mobilizar"] do oponente que foi completada e mirou sua zona, a ser desferido contra um alvo à escolha do atacante.',
          // Efeito
          effect: function () {}
        }
      );

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = ogre.content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 56;

      /// Iniciativa
      currentAttributes.initiative = 3;

      /// Vigor
      currentAttributes.stamina = 5;

      /// Agilidade
      currentAttributes.agility = 3;

      /// Vontade
      currentAttributes.will = 5;

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = ogre.content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'unarmed',
        modifier: 0,
        damage: {
          concussion: 3
        },
        recovery: 3,
        range: 'M3'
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
Ogre.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Ogre }
} );
