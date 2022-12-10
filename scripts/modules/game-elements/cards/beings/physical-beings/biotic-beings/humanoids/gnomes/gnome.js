// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gnome = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this,
      { attributes } = stats;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let [ roleType, fighting, channeling ] = [ typeset.role.type, stats.combativeness.fighting, stats.combativeness.channeling ];

    // Atributos

    /// Ajuste por nível de experiência
    if( typeset.experience.level == 2 ) {
      if( roleType == 'melee' ) {
        attributes.increase( 1, 'stamina' );
        attributes.decrease( 2, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 1, 'will' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 2, 'stamina' );
        attributes.decrease( 2, 'agility' );
        attributes.increase( 1, 'will' );
      }
    }

    /// Definição dos valores originais dos atributos
    Object.oAssignByCopy( attributes.base, attributes.current );

    // Combatividade

    /// De lutador
    fighting: {
      let meleeWeapons = Object.values( fighting.weapons ).filter( weapon => weapon.type == 'melee' ).map( weapon => weapon.name );

      // Ajuste de habilidades
      for( let weapon of meleeWeapons ) fighting.decrease( 1, weapon );

      // Definição dos valores originais das habilidades de luta
      fighting.setBaseSkill();
    }

    /// De canalizador
    channeling: {
      let paths = stats.combativeness.channeling.paths;

      // Ajuste de habilidades
      [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 1 ];

      // Definição dos valores originais das habilidades de canalização
      channeling.setBaseSkill();

      // Para lutadores, define configurações finais de canalização
      if( roleType != 'magical' ) channeling.close();
    }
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
      // Coletividade Mágica – Implementado via parte do código de 'clearSpellData', em 'action-channel', e 'adjustDisuseActivity', em 'spell'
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
