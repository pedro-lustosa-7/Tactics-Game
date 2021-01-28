// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Pool = function ( config ) {
  // Iniciação de propriedades
  Pool.init( this );

  // Identificadores
  var [ name, owner ] = [ config.name, config.owner ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( owner instanceof m.Player );
  }

  // Superconstrutor
  m.Environment.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || `${ owner.parity }-pool`;

  /// Dono
  this.owner = owner;

  /// Paridade
  this.parity = owner.parity;

  /// Plano de fundo
  this.addChild( this.background );

  /// Banca

  //// Geração
  var table = this.table = new m.Table( { pool: this } );

  //// Posicionamento
  table.position.set( this.width * .5 - table.width * .5, Pool.paddingY );

  /// Reserva

  //// Geração
  var reserve = this.reserve = new m.Reserve( { pool: this } );

  //// Posicionamento
  reserve.position.set( this.width * .5 - reserve.width * .5, this.height - ( reserve.height + Pool.paddingY ) );

  // Vinculamento de ambiente com dono
  owner.pool = this;

  // Inclusão dos ambientes no rol
  this.addChild( table, reserve );
}

/// Propriedades do construtor
Object.defineProperties( Pool, {
  // Nome
  name: {
    value: 'pool', enumerable: true
  },
  // Preenchimento vertical
  paddingY: {
    value: 20, enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function ( pool ) {
      // Chama 'init' ascendente
      m.Environment.init( pool );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( pool instanceof Pool );

      // Atribuição de propriedades iniciais

      /// Dono
      pool.owner = undefined;

      /// Paridade
      pool.parity = '';

      /// Plano de fundo
      pool.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'the-pool' ] );

      /// Banca
      pool.table = undefined;

      /// Reserva
      pool.reserve = undefined;

      /// Coloca carta em ambiente
      pool.put = function ( card, environment = 'table' ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( card instanceof m.Card );
          m.oAssert( this.parity == card.owner.parity );
          m.oAssert( [ 'table', 'reserve' ].includes( environment ) );
        }

        // Colocação da carta
        for( let slot of this[ environment ].grid.slots ) {
          // Encontra casa vazia
          if( slot.card ) continue;

          // Prepara carta para ser retirada do campo, caso ela esteja lá
          let field = card.isAt( m.Field );
          if( field ) field.withdraw( card );

          // Adapta o tamanho da carta para o da casa
          for( let size of [ 'width', 'height' ] ) card[ size ] = slot[ size ];

          // Controla exibição do título e subtítulo da carta
          for( let section of [ 'heading', 'footer' ] ) card.body.front[ section ].visible = m.gameWindow.developmentEnv ? true : false;

          // Remove referência à carta em sua casa antiga
          if( card.slot ) card.slot.card = null;

          // Captura relação entre carta e sua nova casa
          [ card.slot, slot.card ] = [ slot, card ];

          // Inativa cartas de entes
          if( card instanceof m.Being ) card.activity = 'inactive';

          return slot.addChild( card );
        }
        // Indica que carta não pôde ser colocada no ambiente
        return false;
      };

      /// Retira carta de ambiente
      pool.withdraw = function ( card ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( card instanceof m.Card );
          m.oAssert( this.parity == card.owner.parity );
        }

        // Não executa função caso carta não esteja no rol
        if( !card.isAt( m.Pool ) ) return false;

        // Retira carta da casa
        card.slot.removeChild( card );

        // Alheia carta
        card.activity = 'unlinked';

        // Remove relação entre carta e sua nova casa
        card.slot = card.slot.card = null;

        // Retorna carta retirada
        return card;
      };
    }
  }
} );

/// Propriedades do protótipo
Pool.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Pool }
} );
