// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ManeuverRapture = function ( config = {} ) {
  // Iniciação de propriedades
  ManeuverRapture.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( !config.range || config.range == 'G1' );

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
}

/// Propriedades do protótipo
ManeuverRapture.prototype = Object.create( m.OffensiveManeuver.prototype, {
  // Construtor
  constructor: { value: ManeuverRapture }
} );
