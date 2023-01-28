// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ManeuverRapture = function ( config = {} ) {
  // Iniciação de propriedades
  ManeuverRapture.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.damage?.ether > 0 );
    m.oAssert( !config.range || config.range == 'G1' );
  }

  // Superconstrutor
  m.OffensiveManeuver.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ManeuverRapture.init = function ( maneuver ) {
    // Chama 'init' ascendente
    m.OffensiveManeuver.init( maneuver );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( maneuver instanceof ManeuverRapture );

    // Atribuição de propriedades iniciais

    /// Nome
    maneuver.name = 'maneuver-rapture';

    /// Alcance
    maneuver.range = 'G1';
  }

  // Aplica dano colateral da manobra
  ManeuverRapture.applyCollateralDamage = function ( being, spentPoints ) {
    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( being instanceof m.Being );
      m.oAssert( being.content.stats.effectivity.maneuvers.natural.current.attacks.some( attack => attack instanceof ManeuverRapture ) );
      m.oAssert( Number.isInteger( spentPoints ) && spentPoints >= 0 );
    }

    // Identificadores
    var beingAttack = m.GameAction.currents.find( action => action instanceof m.ActionAttack && action.committer == being );

    // Não executa função caso ente não esteja cometendo um ataque
    if( !beingAttack ) return false;

    // Adiciona evento para reduzir energia de ente astral após término de seu ataque
    m.events.actionChangeEnd.complete.add(
      beingAttack, () => ( new m.DamageEther( { points: 2 } ) ).inflictPoints( spentPoints * 2, being ), { once: true }
    );
  }
}

/// Propriedades do protótipo
ManeuverRapture.prototype = Object.create( m.OffensiveManeuver.prototype, {
  // Construtor
  constructor: { value: ManeuverRapture }
} );
