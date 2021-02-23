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
      pool.put = function ( card ) {
        // Identificadores
        var environment = card.deck instanceof m.MainDeck ? this.table : this.reserve;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( card instanceof m.Card );
          m.oAssert( this.owner == card.deck.owner );
        }

        // Colocação da carta
        for( let slot of environment.grid.slots ) {
          // Encontra casa vazia, ou uma a que carta pertence
          if( slot.card && slot.card != card ) continue;

          // Retira carta do ambiente em que estiver, se aplicável
          if( !m.gameWindow.currentMatch.environments.field.withdraw( card ) ) this.withdraw( card, true );

          // Adapta o tamanho da carta para o da casa
          for( let size of [ 'width', 'height' ] ) card[ size ] = slot[ size ];

          // Controla exibição do título e subtítulo da carta
          for( let section of [ 'heading', 'footer' ] ) card.body.front[ section ].visible = m.gameWindow.developmentEnv ? true : false;

          // Captura relação entre carta e sua nova casa
          [ card.slot, slot.card ] = [ slot, card ];

          // Adiciona carta à lista de cartas em sua grade
          environment.grid.cards.push( card );

          // Se ambiente for a reserva, altera cor de casa
          if( environment instanceof m.Reserve ) slot.toStyle( 'withdrawn' );

          // Inseri carta na casa e a retorna
          return slot.addChild( card );
        }

        // Indica que carta não pôde ser colocada no ambiente
        return false;
      };

      /// Retira carta de ambiente
      pool.withdraw = function ( card, resetSlot = false ) {
        // Identificadores
        var cardEnvironment = card.getParentPlace( m.Environment ),
            poolGridCards = [ m.Table, m.Reserve ].some( environment => cardEnvironment instanceof environment ) ? cardEnvironment.grid.cards : null;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( card instanceof m.Card );
          m.oAssert( this.owner == card.deck.owner );
        }

        // Não executa função caso carta não esteja em sua grade
        if( !poolGridCards ) return false;

        // Retira carta da casa
        card.slot.removeChild( card );

        // Retira carta da lista de cartas em sua grade
        poolGridCards.splice( poolGridCards.indexOf( card ), 1 );

        // Altera estilo de casa para indicar que está vazia
        card.slot.toStyle( 'empty' );

        // Remove relação de casa com carta, se aplicável
        if( resetSlot ) card.slot.card = null;

        // Remove relação de carta com casa
        card.slot = null;

        // Retorna carta retirada
        return card;
      };

      /// Remove e desrelaciona todas as cartas em ambiente do rol
      pool.clear = function ( ...environmentsName ) {
        // Identificadores
        var [ environmentsName, removedCards ] = [ environmentsName.length ? environmentsName : [ 'table', 'reserve' ], [] ];

        // Validação
        if( m.gameWindow.developmentEnv ) environmentsName.every( name => name in this );

        // Limpeza dos ambientes
        for( let name of environmentsName ) {
          let environment = this[ name ];

          for( let slot of environment.grid.slots ) {
            // Filtra apenas casas relacionadas a uma carta
            if( !slot.card ) continue;

            // Alheia carta e a adiciona à lista de cartas removidas
            removedCards.push( slot.card.activity == 'unlinked' ? this.withdraw( slot.card, true ) : slot.card.unlink() );
          }
        }

        // Retorna cartas removidas
        return removedCards.filter( card => card );
      };
    }
  }
} );

/// Propriedades do protótipo
Pool.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Pool }
} );
