// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const FieldSlot = function ( config = {} ) {
  // Identificadores
  var { environment } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( environment instanceof m.Field );

  // Superconstrutor
  m.CardSlot.call( this, config );

  // Configurações pós-superconstrutor

  /// Medidas
  [ this.width, this.height ] = [ environment.constructor.slotWidth, environment.constructor.slotHeight ];

  // Configurações da casa

  /// Interatividade
  this.interactive = true;

  /// Evento para ser mirada
  this.addListener( 'dblclick', m.GameAction.selectTarget );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FieldSlot.init = function ( slot ) {
    // Chama 'init' ascendente
    m.CardSlot.init( slot );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( slot instanceof FieldSlot );

    // Atribuição de propriedades iniciais

    /// Vinculatividade
    Object.oAssignByCopy( slot, m.attachable.call( slot ) );

    // Atribuição de propriedades de 'maxAttachments'
    let maxAttachments = slot.maxAttachments;

    /// Magias
    maxAttachments.spell = 1;

  }
}

/// Propriedades do protótipo
FieldSlot.prototype = Object.create( m.CardSlot.prototype, {
  // Construtor
  constructor: { value: FieldSlot }
} );
