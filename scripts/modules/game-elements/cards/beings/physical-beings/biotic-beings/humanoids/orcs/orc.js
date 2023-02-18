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

  // Eventos

  /// Para aplicar efeito da característica 'powerfulShots'
  m.events.cardUseEnd.useInOut.add( this, Orc.triggerPowerfulShots, { context: Orc } );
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
      // Disparos Poderosos – Implementado via método local 'triggerPowerfulShots'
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

  // Ativação do efeito da característica 'powerfulShots'
  Orc.triggerPowerfulShots = function ( eventData = {} ) {
    // Identificadores
    var { eventCategory, eventType, eventTarget: orc, useTarget: item } = eventData;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( eventCategory == 'card-use' && [ 'use-in', 'use-out' ].includes( eventType ) );
      m.oAssert( orc instanceof this );
      m.oAssert( item instanceof m.Card );
    }

    // Não executa função caso alvo do uso não seja um arco
    if( !( item instanceof m.WeaponBow ) ) return;

    // Delega operação da característica em função de se arco foi usado ou desusado
    return eventType == 'use-in' ? increaseStats() : decreaseStats();

    // Aumenta estatísticas atinentes de manobra 'disparar'
    function increaseStats() {
      // Identificadores
      var shootAttack = item.content.stats.effectivity.current.attacks.find( attack => attack instanceof m.ManeuverShoot ),
          rangeScope = shootAttack.range.replace( /\d/g, '' ),
          rangeExtension = Number( shootAttack.range.replace( /\D/g, '' ) );

      // Para caso penetração seja menor que 10
      if( shootAttack.penetration < 10 ) {
        // Aumenta penetração
        shootAttack.penetration += 1;

        // Registra aumento da penetração
        shootAttack.changes.penetration.push( { name: 'orc-powerful-shots', value: 1 } );
      }

      // Para caso extensão do alcance seja menor que 5
      if( rangeExtension < 5 ) {
        // Aumenta alcance
        shootAttack.range = rangeScope + ++rangeExtension;

        // Registra aumento do alcance
        shootAttack.changes.range.push( { name: 'orc-powerful-shots', value: 1 } );
      }
    }

    // Reduz estatísticas atinentes de manobra 'disparar'
    function decreaseStats() {
      // Identificadores
      var shootAttack = item.content.stats.effectivity.current.attacks.find( attack => attack instanceof m.ManeuverShoot ),
          rangeScope = shootAttack.range.replace( /\d/g, '' ),
          rangeExtension = Number( shootAttack.range.replace( /\D/g, '' ) ),
          penetrationChangeIndex = shootAttack.changes.penetration.findIndex( change => change.name == 'orc-powerful-shots' ),
          rangeChangeIndex = shootAttack.changes.range.findIndex( change => change.name == 'orc-powerful-shots' );

      // Caso tenha havido uma alteração na penetração
      if( penetrationChangeIndex >= 0 ) {
        // Reduz penetração
        shootAttack.penetration -= 1;

        // Remove registro do aumento da penetração
        shootAttack.changes.penetration.splice( penetrationChangeIndex, 1 );
      }

      // Caso tenha havido uma alteração no alcance
      if( rangeChangeIndex >= 0 ) {
        // Reduz alcance
        shootAttack.range = rangeScope + --rangeExtension;

        // Remove registro do aumento do alcance
        shootAttack.changes.range.splice( rangeChangeIndex, 1 );
      }
    }
  }
}

/// Propriedades do protótipo
Orc.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Orc }
} );
