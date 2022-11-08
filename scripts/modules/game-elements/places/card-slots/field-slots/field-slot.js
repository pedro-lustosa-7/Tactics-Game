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

    /// Retorna casas adjacentes a esta
    slot.getAdjacentSlots = function () {
      // Identificadores
      let field = this.environment,
          fieldSlots = [ ...field.grids.odd.slots, ...field.divider.slots, ...field.grids.even.slots ],
          fieldRows = fieldSlots.oChunk( value => value.name.endsWith( '1' ) ),
          slotRowIndex = fieldRows.findIndex( row => row.includes( this ) ),
          slotColumnIndex = fieldRows[ slotRowIndex ].findIndex( slot => slot == this ),
          adjacentSlots = [];

      // Adiciona ao arranjo de casas adjacentes casas de fileiras adjacentes
      adjacentSlots = adjacentSlots.concat(
        [ fieldRows[ slotRowIndex - 1 ]?.[ slotColumnIndex ], fieldRows[ slotRowIndex + 1 ]?.[ slotColumnIndex ] ].filter( slot => slot )
      );

      // Adiciona ao arranjo de casas adjacentes casas de colunas adjacentes
      adjacentSlots = adjacentSlots.concat(
        [ fieldRows[ slotRowIndex ][ slotColumnIndex - 1 ], fieldRows[ slotRowIndex ][ slotColumnIndex + 1 ] ].filter( slot => slot )
      );

      // Retorna casas adjacentes
      return adjacentSlots;
    }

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
