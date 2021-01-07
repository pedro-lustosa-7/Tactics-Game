// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Table = function ( config ) {
  // Identificadores
  var [ name, pool ] = [ config.name, config.pool ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( pool instanceof m.Pool, 'Argument "pool" must be an instance of Pool.' );
  }

  // Superconstrutor
  PIXI.Container.call( this );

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

/// Propriedades iniciais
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

/// Propriedades do protótipo
Table.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: Table, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Dono
  owner: {
    value: undefined, writable: true, enumerable: true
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
