// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Table = function ( config = {} ) {
  // Iniciação de propriedades
  Table.init( this );

  // Identificadores
  var { name, pool } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( pool instanceof m.Pool );

  // Superconstrutor
  m.Environment.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || `${ pool.parity }-table`;

  /// Dono, paridade
  for( let keyName of [ 'owner', 'parity' ] ) this[ keyName ] = pool[ keyName ];

  /// Grade

  //// Geração
  var grid = this.grid = new m.CardGrid( { owner: this.owner, environment: this } );

  //// Inclusão na banca
  this.addChild( grid );
}

/// Propriedades do construtor
defineProperties: {
  // Letra identificadora
  Table.charId = 'T';

  // Largura de casas
  Table.slotWidth = m.Card.sizes.poolSlot.width;

  // Altura de casas
  Table.slotHeight = m.Card.sizes.poolSlot.height;

  // Espessura de bordas de casas
  Table.slotBorderSize = 2;

  // Espaçamento horizontal entre casas
  Table.slotMarginX = 25.5;

  // Espaçamento vertical entre casas
  Table.slotMarginY = 12.75;

  // Quantidade de fileiras de grades
  Table.gridRowsQuantity = 5;

  // Quantidade de colunas de grades
  Table.gridColumnsQuantity = 6;

  // Largura de grades
  Table.gridWidth = ( Table.slotWidth + Table.slotMarginX ) * Table.gridColumnsQuantity - Table.slotMarginX + Table.slotBorderSize * 2;

  // Altura de grades
  Table.gridHeight = ( Table.slotHeight + Table.slotMarginY ) * Table.gridRowsQuantity - Table.slotMarginY + Table.slotBorderSize * 2;

  // Iniciação de propriedades
  Table.init = function ( table ) {
    // Chama 'init' ascendente
    m.Environment.init( table );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( table instanceof Table );

    // Atribuição de propriedades iniciais

    /// Dono
    table.owner = undefined;

    /// Paridade
    table.parity = '';

    /// Grade
    table.grid = undefined;
  }
}

/// Propriedades do protótipo
Table.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Table }
} );
