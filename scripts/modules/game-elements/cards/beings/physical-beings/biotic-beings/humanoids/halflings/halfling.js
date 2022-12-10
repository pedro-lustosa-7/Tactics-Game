// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Halfling = function ( config = {} ) {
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

    /// Definição dos valores originais dos atributos
    Object.oAssignByCopy( attributes.base, attributes.current );

    // Combatividade

    /// De lutador

    //// Ajuste de habilidades
    for( let weapon of [ 'sling', 'crossbow' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Halfling.init = function ( halfling ) {
    // Chama 'init' ascendente
    m.Humanoid.init( halfling );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( halfling instanceof Halfling );

    // Atribuição de propriedades de 'content.typeset'
    let typeset = halfling.content.typeset;

    /// Raça
    typeset.race = 'halfling';

    /// Tamanho
    typeset.size = 'small';

    // Atribuição de propriedades de 'content.traits'
    let traits = halfling.content.traits;

    /// Inserção inicial das características
    Object.assign( traits, {
      // Batedores Irrequietos – Implementado via parte do código dos arquivos 'action-relocate' e 'game-match'
      restlessScouting: {
        name: 'restless-scouting'
      },
      // Destino Agraciado
      blessedFate: {
       name: 'blessed-fate'
      }
    } );

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = halfling.content.stats.attributes.current;

    /// Vida
    currentAttributes.health = 18;

    /// Iniciativa
    currentAttributes.initiative = 6;

    /// Vigor
    currentAttributes.stamina = 3;

    /// Agilidade
    currentAttributes.agility = 8;

    /// Vontade
    currentAttributes.will = 4;

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = halfling.content.stats.effectivity.maneuvers.natural.current;

    /// Ataques
    currentNaturalManeuvers.attacks.push( {
      name: 'unarmed',
      staticModifier: 0,
      damage: {
        blunt: 1
      },
      recovery: 3,
      range: 'M1'
    } );

    /// Defesas
    currentNaturalManeuvers.defenses.push( {
      name: 'dodge',
      staticModifier: 0,
      recovery: 0
    } );
  }
}

/// Propriedades do protótipo
Halfling.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Halfling }
} );
