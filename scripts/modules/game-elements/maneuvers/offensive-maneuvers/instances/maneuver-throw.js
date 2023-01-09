// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ManeuverThrow = function ( config = {} ) {
  // Iniciação de propriedades
  ManeuverThrow.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( !config.range || config.range == 'R0' );

  // Superconstrutor
  m.OffensiveManeuver.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ManeuverThrow.init = function ( maneuver ) {
    // Chama 'init' ascendente
    m.OffensiveManeuver.init( maneuver );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( maneuver instanceof ManeuverThrow );

    // Atribuição de propriedades iniciais

    /// Nome
    maneuver.name = 'maneuver-throw';

    /// Alcance
    maneuver.range = 'R0';

    /// Defesas válidas
    maneuver.defenses = [ m.ManeuverCover, m.ManeuverDodge ];
  }
}

/// Propriedades do protótipo
ManeuverThrow.prototype = Object.create( m.OffensiveManeuver.prototype, {
  // Construtor
  constructor: { value: ManeuverThrow }
} );
