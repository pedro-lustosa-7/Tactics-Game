// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Reserve = function ( config ) {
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
Reserve.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: Reserve, enumerable: true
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
  },
  // Coloca carta em casa no ambiente
  put: {
    value: function ( card ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( card instanceof m.Card, 'Argument "card" must be an instance of Card.' );
        m.oAssert( this.parity == card.parity, 'Argument "card" must have the same parity of the reserve.' );
      }

      // Colocação da carta
      for( let slot of this.grid.slots ) {
        // Encontra casa vazia
        if( slot.children.some( child => child instanceof m.Card ) ) continue;

        // Adapta o tamanho da carta para o da casa
        for( let size of [ 'width', 'height' ] ) card[ size ] = slot[ size ];

        // Controla exibição do título e subtítulo da carta
        for( let section of [ 'heading', 'footer' ] ) card.body.front[ section ].visible = m.gameWindow.developmentEnv ? true : false;

        return slot.addChild( card );
      }

      // Indica que carta não pôde ser colocada no ambiente
      return false;
    },
    enumerable: true
  }
} );
