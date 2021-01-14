// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Reserve = function ( config ) {
  // Identificadores
  var [ name, pool ] = [ config.name, config.pool ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( pool instanceof m.Pool );
  }

  // Superconstrutor
  m.Environment.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || `${ pool.parity }-reserve`;

  /// Dono, paridade
  for( let keyName of [ 'owner', 'parity' ] ) this[ keyName ] = pool[ keyName ];

  /// Grade

  //// Geração
  var grid = this.grid = new m.CardGrid( { owner: this.owner, environment: Reserve } );

  //// Inclusão na reserva
  this.addChild( grid );
}

/// Propriedades iniciais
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

/// Propriedades do protótipo
Object.oCreate( Reserve, m.Environment, {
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
