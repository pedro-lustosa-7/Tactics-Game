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

  /// Para humanoides de nível 2, ajusta atributos por cargo
  if( experience.level == 2 ) {
    // Para combatentes próximos, pequena redução da vontade
    if( role.type == 'melee' ) attributes.decrease( 1, 'will' )

    // Para combatentes distantes, pequena redução da agilidade e vontade
    else if( role.type == 'ranged' ) attributes.decrease( 1, 'agility' ).decrease( 1, 'will' )

    // Para combatentes mágicos, grande redução do vigor e pequena redução da agilidade
    else if( role.type == 'magical' ) attributes.decrease( 2, 'stamina' ).decrease( 1, 'agility' );
  }

  /// Define valores originais dos atributos
  Object.oAssignByCopy( attributes.base, attributes.current );

  /// Ajusta habilidades de luta
  for( let weapon of [ 'sling', 'crossbow' ] ) combativeness.fighting.increase( 1, weapon, true );

  // Eventos

  /// Zera pontos de destino embutidos quando metadílio for removido ou alheado
  for( let eventType of [ 'removed', 'unlinked' ] ) m.events.cardActivityEnd[ eventType ].add( this, () => this.content.stats.fatePoints = 0 );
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
      // Destino Agraciado – Implementado via método local 'controlFatePoints'
      blessedFate: {
       name: 'blessed-fate'
      }
    } );

    // Atribuição de propriedades de 'content.stats'
    let stats = halfling.content.stats;

    /// Pontos de destino
    stats.fatePoints = 0;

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
        range: 'M1',
        source: halfling
      } )
    );

    /// Defesas
    currentNaturalManeuvers.defenses.push( new m.ManeuverDodge( {
      source: halfling
    } ) );
  }

  // Controla fluxo dos pontos de destino de 'blessedFate'
  Halfling.controlFatePoints = function ( eventData = {} ) {
    // Identificadores
    var targetHalflings = m.GameMatch.current.decks.getAllCards( { skipAssets: true, skipTokens: true, skipSideDeck: true } ).filter( card =>
          card instanceof Halfling && [ 'active', 'suspended' ].includes( card.activity )
        ),
        { eventCategory, eventType, eventTarget } = eventData;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( eventCategory == 'flow-change' );
      m.oAssert( eventType == 'begin' && eventTarget.name.startsWith( 'pre-combat-' ) || eventType == 'finish' && eventTarget instanceof m.BattleTurn );
    }

    // Não executa função caso não haja metadílios alvo
    if( !targetHalflings.length ) return false;

    // Delega operação em função do fluxo atual da partida
    return eventType == 'begin' ? addFatePoints() : removeFatePoints();

    // Concede a metadílios pontos de destino embutidos
    function addFatePoints() {
      // Define pontos de destino embutidos de metadílios alvo como 1
      for( let halfling of targetHalflings ) halfling.content.stats.fatePoints = 1;
    }

    // Remove de metadílios pontos de destino embutidos
    function removeFatePoints() {
      // Zera pontos de destino embutidos de metadílios alvo
      for( let halfling of targetHalflings ) halfling.content.stats.fatePoints = 0;
    }
  }
}

/// Propriedades do protótipo
Halfling.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Halfling }
} );
