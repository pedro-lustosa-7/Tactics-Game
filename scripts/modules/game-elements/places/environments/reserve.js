// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Reserve = function ( config ) {
  // Iniciação de propriedades
  Reserve.init( this );

  // Identificadores
  var [ name, pool ] = [ config.name, config.pool ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( pool instanceof m.Pool );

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

/// Propriedades do construtor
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
    value: m.Card.sizes.poolSlot.width, enumerable: true
  },
  // Altura de casas
  slotHeight: {
    value: m.Card.sizes.poolSlot.height, enumerable: true
  },
  // Espaçamento horizontal entre casas
  slotMarginX: {
    value: 42.5, enumerable: true
  },
  // Espaçamento vertical entre casas
  slotMarginY: {
    value: 12.75, enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function ( reserve ) {
      // Chama 'init' ascendente
      m.Environment.init( reserve );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( reserve instanceof Reserve );

      // Atribuição de propriedades iniciais

      /// Dono
      reserve.owner = undefined;

      /// Paridade
      reserve.parity = '';

      /// Grade
      reserve.grid = undefined;
    }
  }
} );

/// Propriedades do protótipo
Reserve.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Reserve }
} );
