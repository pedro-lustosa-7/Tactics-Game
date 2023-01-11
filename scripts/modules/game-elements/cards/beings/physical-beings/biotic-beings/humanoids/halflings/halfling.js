// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Halfling = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset, typeset: { role, experience }, stats, stats: { attributes, combativeness } } } = this;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Configurações pós-superconstrutor

  /// Ajusta atributos por nível de experiência e cargo
  if( experience.level == 2 ) {
    if( role.type == 'melee' ) {
      attributes.decrease( 1, 'will' );
    }
    else if( role.type == 'ranged' ) {
      attributes.decrease( 1, 'agility' );
      attributes.decrease( 1, 'will' );
    }
    else if( role.type == 'magical' ) {
      attributes.decrease( 2, 'stamina' );
      attributes.decrease( 1, 'agility' );
    }
  }

  /// Define valores originais dos atributos
  Object.oAssignByCopy( attributes.base, attributes.current );

  /// Ajusta habilidades de luta
  for( let weapon of [ 'sling', 'crossbow' ] ) combativeness.fighting.increase( 1, weapon, true );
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
    currentNaturalManeuvers.attacks.push(
      new m.ManeuverUnarmed( {
        damage: { blunt: 1 },
        range: 'M1'
      } )
    );

    /// Defesas
    currentNaturalManeuvers.defenses.push( new m.ManeuverDodge() );
  }
}

/// Propriedades do protótipo
Halfling.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Halfling }
} );
