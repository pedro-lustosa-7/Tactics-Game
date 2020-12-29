// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const Table = function ( config ) {
  // Validação
  if( ![ 'odd', 'even' ].includes( config.parity ) ) throw new Error( 'Argument "parity" must be "odd" or "even".' );

  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades

  /// Nome
  this.name = config.name || `${ config.parity }-table`;

  /// Paridade
  this.parity = config.parity;

  /// Grade

  //// Geração
  var grid = this.grid = new m.CardGrid( { parity: this.parity, environment: Table } );

  //// Inclusão na banca
  this.addChild( grid );
}

// Propriedades iniciais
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
    value: 73, enumerable: true
  },
  // Altura de casas
  slotHeight: {
    value: 102, enumerable: true
  },
  // Espaçamento horizontal entre casas
  slotMarginX: {
    value: 32, enumerable: true
  },
  // Espaçamento vertical entre casas
  slotMarginY: {
    value: 10, enumerable: true
  }
} );

// Propriedades do protótipo
Table.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: Table, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Paridade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Grade
  grid: {
    value: undefined, writable: true, enumerable: true
  }
} );
