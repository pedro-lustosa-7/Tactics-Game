// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Goblin = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset, typeset: { role, experience }, stats, stats: { attributes, combativeness } } } = this;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Configurações pós-superconstrutor

  /// Para humanoides de nível 2, ajusta atributos por cargo
  if( experience.level == 2 ) {
    // Para combatentes próximos, pequeno aumento do vigor e grande redução da vontade
    if( role.type == 'melee' ) attributes.increase( 1, 'stamina' ).decrease( 2, 'will' )

    // Para combatentes distantes, pequena redução do vigor e agilidade
    else if( role.type == 'ranged' ) attributes.decrease( 1, 'stamina' ).decrease( 1, 'agility' )

    // Para combatentes mágicos, grande redução do vigor e pequena redução da agilidade
    else if( role.type == 'magical' ) attributes.decrease( 2, 'stamina' ).decrease( 1, 'agility' );
  }

  /// Define valores originais dos atributos
  Object.oAssignByCopy( attributes.base, attributes.current );

  /// Ajusta habilidades de luta
  fighting: {
    // Identificadores
    let rangedWeapons = Object.values( combativeness.fighting.weapons ).filter( weapon => weapon.type == 'ranged' ).map( weapon => weapon.name );

    // Ajuste das habilidades de combate distante
    for( let weapon of rangedWeapons ) combativeness.fighting.decrease( 1, weapon, true );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Goblin.init = function ( goblin ) {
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

    /// Inserção inicial das características
    Object.assign( traits, {
      // Emboscada Oportuna – Implementado via parte do código dos arquivos 'action-deploy' e 'combat-period'
      timelyAmbush: {
        name: 'timely-ambush'
      },
      // Recuo Matreiro – Implementado via parte do código dos arquivos 'action-retreat' e 'combat-period'
      skitteringRetreat: {
       name: 'skittering-retreat'
      }
    } );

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
    currentNaturalManeuvers.attacks.push(
      new m.ManeuverUnarmed( {
        damage: { blunt: 1 },
        range: 'M1',
        source: goblin
      } )
    );

    /// Defesas
    currentNaturalManeuvers.defenses.push( new m.ManeuverDodge( {
      source: goblin
    } ) );
  }
}

/// Propriedades do protótipo
Goblin.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Goblin }
} );
