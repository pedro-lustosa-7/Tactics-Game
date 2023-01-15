// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameManeuver = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name && typeof this.name == 'string' && this.name.startsWith( 'maneuver-' ) );
    m.oAssert( !config.modifier || config.modifier >= -5 && config.modifier <= 5 );
    m.oAssert( !config.recovery || config.recovery >= 0 && config.recovery <= 5 );
  }

  // Atribuição do modificador e da recuperação
  for( let property of [ 'modifier', 'recovery' ] ) this[ property ] = config[ property ] || this[ property ];
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GameManeuver.init = function ( maneuver ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( maneuver instanceof GameManeuver );

    // Atribuição de propriedades iniciais

    /// Nome
    maneuver.name = '';

    /// Modificador
    maneuver.modifier = 0;

    /// Recuperação
    maneuver.recovery = 0;
  }
}
