// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Reserve = function ( config = {} ) {
  // Iniciação de propriedades
  Reserve.init( this );

  // Identificadores
  var { name, pool } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( pool instanceof m.Pool );

  // Superconstrutor
  m.Environment.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || `${ pool.parity }-reserve`;

  /// Dono, paridade
  for( let keyName of [ 'owner', 'parity' ] ) this[ keyName ] = pool[ keyName ];

  /// Grade

  //// Geração
  var grid = this.grid = new m.CardGrid( { owner: this.owner, environment: this } );

  //// Inclusão na reserva
  this.addChild( grid );
}

/// Propriedades do construtor
defineProperties: {
  // Letra identificadora
  Reserve.charId = 'R';

  // Largura de casas
  Reserve.slotWidth = m.Card.sizes.poolSlot.width;

  // Altura de casas
  Reserve.slotHeight = m.Card.sizes.poolSlot.height;

  // Espessura de bordas de casas
  Reserve.slotBorderSize = 2;

  // Espaçamento horizontal entre casas
  Reserve.slotMarginX = 42.5;

  // Espaçamento vertical entre casas
  Reserve.slotMarginY = 12.75;

  // Quantidade de fileiras de grades
  Reserve.gridRowsQuantity = 2;

  // Quantidade de colunas de grades
  Reserve.gridColumnsQuantity = 5;

  // Largura de grades
  Reserve.gridWidth = ( Reserve.slotWidth + Reserve.slotMarginX ) * Reserve.gridColumnsQuantity - Reserve.slotMarginX + Reserve.slotBorderSize * 2;

  // Altura de grades
  Reserve.gridHeight = ( Reserve.slotHeight + Reserve.slotMarginY ) * Reserve.gridRowsQuantity - Reserve.slotMarginY + Reserve.slotBorderSize * 2;

  // Iniciação de propriedades
  Reserve.init = function ( reserve ) {
    // Chama 'init' ascendente
    m.Environment.init( reserve );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( reserve instanceof Reserve );

    // Atribuição de propriedades iniciais

    /// Dono
    reserve.owner = undefined;

    /// Paridade
    reserve.parity = '';

    /// Grade
    reserve.grid = undefined;
  }
}

/// Propriedades do protótipo
Reserve.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Reserve }
} );
