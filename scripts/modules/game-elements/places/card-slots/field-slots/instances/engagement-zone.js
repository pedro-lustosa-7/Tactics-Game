// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const EngagementZone = function ( config = {} ) {
  // Iniciação de propriedades
  EngagementZone.init( this );

  // Identificadores
  var { owner } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( owner === null );

  // Superconstrutor
  m.FieldSlot.call( this, config );

  // Configurações pós-superconstrutor

  /// Medidas
  [ this.width, this.height ] = [ EngagementZone.width, EngagementZone.height ];
}

/// Propriedades do construtor
defineProperties: {
  // Largura de casas
  EngagementZone.width = m.Card.sizes.fieldSlot.width;

  // Altura de casas
  EngagementZone.height = m.Card.sizes.fieldSlot.height;

  // Iniciação de propriedades
  EngagementZone.init = function ( slot ) {
    // Chama 'init' ascendente
    m.FieldSlot.init( slot );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( slot instanceof EngagementZone );
  }
}

/// Propriedades do protótipo
EngagementZone.prototype = Object.create( m.FieldSlot.prototype, {
  // Construtor
  constructor: { value: EngagementZone }
} );
