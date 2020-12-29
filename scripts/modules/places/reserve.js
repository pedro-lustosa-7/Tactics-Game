// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const Reserve = function ( config ) {
  // Validação
  if( ![ 'odd', 'even' ].includes( config.parity ) ) throw new Error( 'Argument "parity" must be "odd" or "even".' );

  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades

  /// Nome
  this.name = config.name || `${ config.parity }-reserve`;

  /// Paridade
  this.parity = config.parity;

  /// Grade

  //// Geração
  var grid = this.grid = new m.CardGrid( { parity: this.parity, environment: Reserve } );

  //// Inclusão na reserva
  this.addChild( grid );
}

// Propriedades iniciais
Object.defineProperties( Reserve, {
  // Nome
  name: {
    value: 'reserve', enumerable: true
  },
  // Letra identificadora
  charId: {
    value: 'R', enumerable: true
  },
  // Quantidade de fileiras
  rowsAmount: {
    value: 2, enumerable: true
  },
  // Quantidade de colunas
  columnsAmount: {
    value: 5, enumerable: true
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
    value: 42.5, enumerable: true
  },
  // Espaçamento vertical entre casas
  slotMarginY: {
    value: 10, enumerable: true
  }
} );

// Propriedades do protótipo
Reserve.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: Reserve, enumerable: true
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
