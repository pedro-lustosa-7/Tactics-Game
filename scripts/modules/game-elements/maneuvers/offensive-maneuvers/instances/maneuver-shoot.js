// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ManeuverShoot = function ( config = {} ) {
  // Iniciação de propriedades
  ManeuverShoot.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( config.range?.startsWith( 'R' ) );

  // Superconstrutor
  m.OffensiveManeuver.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ManeuverShoot.init = function ( maneuver ) {
    // Chama 'init' ascendente
    m.OffensiveManeuver.init( maneuver );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( maneuver instanceof ManeuverShoot );

    // Atribuição de propriedades iniciais

    /// Nome
    maneuver.name = 'maneuver-shoot';

    /// Defesas válidas
    maneuver.defenses = [ m.ManeuverCover ];
  }
}

/// Propriedades do protótipo
ManeuverShoot.prototype = Object.create( m.OffensiveManeuver.prototype, {
  // Construtor
  constructor: { value: ManeuverShoot }
} );
