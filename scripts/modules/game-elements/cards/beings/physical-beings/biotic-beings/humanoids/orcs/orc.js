// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Orc = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset, typeset: { role, experience }, stats, stats: { attributes, combativeness } } } = this;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Configurações pós-superconstrutor

  /// Ajusta atributos por nível de experiência e cargo
  if( experience.level == 2 ) {
    if( role.type == 'melee' ) {
      attributes.increase( 1, 'agility' );
      attributes.decrease( 2, 'will' );
    }
    else if( role.type == 'ranged' ) {
      attributes.decrease( 1, 'agility' );
      attributes.decrease( 1, 'will' );
    }
    else if( role.type == 'magical' ) {
      attributes.decrease( 2, 'stamina' );
      attributes.decrease( 2, 'agility' );
      attributes.increase( 1, 'will' );
    }
  }

  /// Define valores originais dos atributos
  Object.oAssignByCopy( attributes.base, attributes.current );

  /// Ajusta habilidades de luta
  for( let weapon of [ 'mace', 'axe' ] ) combativeness.fighting.increase( 1, weapon, true );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Orc.init = function ( orc ) {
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

    /// Inserção inicial das características
    Object.assign( traits, {
      // Adrenalina Feroz
      fierceAdrenaline: {
        name: 'raging-surge'
      },
      // Disparos Poderosos
      powerfulShots: {
       name: 'powerful-shots'
      }
    } );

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
    currentNaturalManeuvers.attacks.push(
      new m.ManeuverUnarmed( {
        damage: { blunt: 3 },
        range: 'M2'
      } )
    );

    /// Defesas
    currentNaturalManeuvers.defenses.push( new m.ManeuverDodge() );
  }
}

/// Propriedades do protótipo
Orc.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Orc }
} );
