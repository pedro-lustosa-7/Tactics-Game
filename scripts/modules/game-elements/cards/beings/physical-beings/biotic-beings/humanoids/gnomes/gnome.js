// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gnome = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset, typeset: { role, experience }, stats, stats: { attributes, combativeness } } } = this;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Configurações pós-superconstrutor

  /// Ajusta atributos por nível de experiência e cargo
  if( experience.level == 2 ) {
    if( role.type == 'melee' ) {
      attributes.increase( 1, 'stamina' );
      attributes.decrease( 2, 'will' );
    }
    else if( role.type == 'ranged' ) {
      attributes.decrease( 1, 'stamina' );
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
  fighting: {
    // Identificadores
    let meleeWeapons = Object.values( combativeness.fighting.weapons ).filter( weapon => weapon.type == 'melee' ).map( weapon => weapon.name );

    // Ajuste das habilidades de combate próximo
    for( let weapon of meleeWeapons ) combativeness.fighting.decrease( 1, weapon, true );
  }

  /// Ajusta habilidades de canalização
  channeling: {
    // Identificadores
    let vothPath = combativeness.channeling.paths.voth;

    // Ajuste das habilidades de Voth
    [ vothPath.polarity, vothPath.raceSkill, vothPath.skill ] = [ 'positive', 1, 1 ];

    // Para lutadores, define configurações finais de canalização
    if( role.type != 'magical' ) m.mixinChanneling.close( this );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Gnome.init = function ( gnome ) {
    // Chama 'init' ascendente
    m.Humanoid.init( gnome );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( gnome instanceof Gnome );

    // Atribuição de propriedades de 'content.typeset'
    let typeset = gnome.content.typeset;

    /// Raça
    typeset.race = 'gnome';

    /// Tamanho
    typeset.size = 'small';

    // Atribuição de propriedades de 'content.traits'
    let traits = gnome.content.traits;

    /// Inserção inicial das características
    Object.assign( traits, {
      // Coletividade Mágica – Implementado via parte do código de 'clearData', em 'action-channel', e 'adjustDisuseActivity', em 'spell'
      sharedMagic: {
        name: 'shared-magic'
      },
      // Inatismo Vôthico – Implementado via método local 'triggerInbredVoth'
      inbredVoth: {
       name: 'inbred-voth'
      }
    } );

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = gnome.content.stats.attributes.current;

    /// Vida
    currentAttributes.health = 21;

    /// Iniciativa
    currentAttributes.initiative = 6;

    /// Vigor
    currentAttributes.stamina = 7;

    /// Agilidade
    currentAttributes.agility = 5;

    /// Vontade
    currentAttributes.will = 7;

    // Atribuição de propriedades de 'content.stats.combativeness'
    let combativeness = gnome.content.stats.combativeness;

    /// Habilidade de canalização
    combativeness.channeling = {};

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = gnome.content.stats.effectivity.maneuvers.natural.current;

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

  // Ativação do efeito da característica 'inbredVoth'
  Gnome.triggerInbredVoth = function ( eventData = {} ) {
    // Apenas executa função ao início do estágio alvo
    if( eventData.method != 'start' ) return false;

    // Identificadores
    var { decks: matchDecks } = m.GameMatch.current,
        targetGnomes = matchDecks.getAllCards( { skipAssets: true, skipTokens: true, skipSideDeck: true } ).filter( card =>
          card instanceof Gnome && [ 'active', 'suspended' ].includes( card.activity )
        ),
        { eventCategory, eventType } = eventData;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'flow-change' && eventType == 'pre-combat-break-period' );

    // Restaura mana de gnomos alvo
    for( let gnome of targetGnomes ) gnome.content.stats.combativeness.channeling.mana.restore( 2, 'voth' );
  }
}

/// Propriedades do protótipo
Gnome.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Gnome }
} );
