// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Ogre = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset, typeset: { role, experience }, stats, stats: { attributes, combativeness } } } = this;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Configurações pós-superconstrutor

  /// Para humanoides de nível 2, ajusta atributos por cargo
  if( experience.level == 2 ) {
    // Para combatentes próximos, pequeno aumento da agilidade e grande redução da vontade
    if( role.type == 'melee' ) attributes.increase( 1, 'agility' ).decrease( 2, 'will' )

    // Para combatentes distantes, pequena redução do vigor e agilidade
    else if( role.type == 'ranged' ) attributes.decrease( 1, 'stamina' ).decrease( 1, 'agility' )

    // Para combatentes mágicos, pequena redução do vigor e grande redução da agilidade
    else if( role.type == 'magical' ) attributes.decrease( 1, 'stamina' ).decrease( 2, 'agility' );
  }

  /// Define valores originais dos atributos
  Object.oAssignByCopy( attributes.base, attributes.current );

  /// Ajusta habilidades de luta
  for( let weapon of [ 'unarmed', 'mace' ] ) combativeness.fighting.increase( 1, weapon, true );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Ogre.init = function ( ogre ) {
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

    /// Inserção inicial das características
    Object.assign( traits, {
      // Caminhada Lenta – Implementado via parte do código dos arquivos 'action-engage' e 'action-disengage'
      slowPace: {
        name: 'slow-pace'
      },
      // Teimosia Tática – Implementado via método local 'validateRedeploymentActions'
      stubbornTactics: {
       name: 'stubborn-tactics'
      }
    } );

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
    currentNaturalManeuvers.attacks.push(
      new m.ManeuverUnarmed( {
        damage: { blunt: 3 },
        range: 'M3',
        source: ogre
      } )
    );

    /// Defesas
    currentNaturalManeuvers.defenses.push( new m.ManeuverDodge( {
      source: ogre
    } ) );
  }

  // Validação de ações de ogros em remobilizações ante a característica 'stubbornTactics'
  Ogre.validateRedeploymentActions = function ( ogre ) {
    // Apenas executa função em turnos da batalha
    if( !( m.GameMatch.current.flow.turn instanceof m.BattleTurn ) ) return;

    // Identificadores
    var matchFlow = m.GameMatch.current.flow,
        targetParity = ogre.deck.owner.parity;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( ogre instanceof m.Ogre );

    // Caso paridade da numeração do turno atual não seja igual à paridade do jogador do ogro, indica que ações de remobilizações não podem ser habilitadas
    if( matchFlow.turn.counter % 2 == ( targetParity == 'odd' ? false : true ) ) return false;

    // Indica que ações de remobilizações podem ser habilitadas
    return true;
  }
}

/// Propriedades do protótipo
Ogre.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Ogre }
} );
