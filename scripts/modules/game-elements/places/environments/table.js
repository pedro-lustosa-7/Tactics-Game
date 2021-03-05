// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Table = function ( config ) {
  // Iniciação de propriedades
  Table.init( this );

  // Identificadores
  var [ name, pool ] = [ config.name, config.pool ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( pool instanceof m.Pool );

  // Superconstrutor
  m.Environment.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || `${ pool.parity }-table`;

  /// Dono, paridade
  for( let keyName of [ 'owner', 'parity' ] ) this[ keyName ] = pool[ keyName ];

  /// Grade

  //// Geração
  var grid = this.grid = new m.CardGrid( { owner: this.owner, environment: Table } );

  //// Inclusão na banca
  this.addChild( grid );
}

/// Propriedades do construtor
Object.defineProperties( Table, {
  // Nome
  name: {
    value: 'table', enumerable: true
  },
  // Letra identificadora
  charId: {
    value: 'T', enumerable: true
  },
  // Quantidade de fileiras
  rowsAmount: {
    value: 5, enumerable: true
  },
  // Quantidade de colunas
  columnsAmount: {
    value: 6, enumerable: true
  },
  // Largura de casas
  slotWidth: {
    value: m.Card.sizes.poolSlot.width, enumerable: true
  },
  // Altura de casas
  slotHeight: {
    value: m.Card.sizes.poolSlot.height, enumerable: true
  },
  // Espaçamento horizontal entre casas
  slotMarginX: {
    value: 25.5, enumerable: true
  },
  // Espaçamento vertical entre casas
  slotMarginY: {
    value: 12.75, enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function ( table ) {
      // Chama 'init' ascendente
      m.Environment.init( table );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( table instanceof Table );

      // Atribuição de propriedades iniciais

      /// Dono
      table.owner = undefined;

      /// Paridade
      table.parity = '';

      /// Grade
      table.grid = undefined;
    }
  }
} );

/// Propriedades do protótipo
Table.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Table }
} );
