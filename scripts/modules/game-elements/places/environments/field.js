// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Field = function ( config ) {
  // Identificadores
  var [ name, owners ] = [ config.name, config.owners ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( owners.odd instanceof m.Player && owners.even instanceof m.Player );
  }

  // Superconstrutor
  m.Environment.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || 'field';

  /// Plano de fundo
  this.background = this.background();
  this.addChild( this.background );

  /// Grades

  //// Geração
  var grids = this.grids = {
    odd: new m.CardGrid( { owner: owners.odd, environment: Field } ),
    even: new m.CardGrid( { owner: owners.even, environment: Field } )
  }

  //// Posicionamento
  grids.odd.position.set( this.width * .5 - grids.odd.width * .5, Field.paddingY );
  grids.even.position.set( this.width * .5 - grids.even.width * .5, this.height - ( grids.even.height + Field.paddingY ) );

  //// Vinculamento de grade com dono e inclusão de grades no campo
  for( let parity in grids ) {
    owners[ parity ].fieldGrid = grids[ parity ];
    this.addChild( grids[ parity ] );
  }

  /// Divisória

  //// Geração
  var boundary = this.boundary = new PIXI.Rectangle( 0, 0, grids.odd.width, grids.odd.height / 2 );

  //// Posicionamento
  boundary.x = this.width * .5 - boundary.width * .5;
  boundary.y = this.height * .5 - boundary.height * .5;
}

/// Propriedades iniciais
Object.defineProperties( Field, {
  // Nome
  name: {
    value: 'field', enumerable: true
  },
  // Letra identificadora
  charId: {
    value: 'F', enumerable: true
  },
  // Quantidade de fileiras
  rowsAmount: {
    value: 4, enumerable: true
  },
  // Quantidade de colunas
  columnsAmount: {
    value: 4, enumerable: true
  },
  // Preenchimento vertical
  paddingY: {
    value: 30, enumerable: true
  },
  // Largura de casas
  slotWidth: {
    value: 106, enumerable: true
  },
  // Altura de casas
  slotHeight: {
    value: 148, enumerable: true
  },
  // Espaçamento horizontal entre casas
  slotMarginX: {
    value: 39.6, enumerable: true
  },
  // Espaçamento vertical entre casas
  slotMarginY: {
    value: 15, enumerable: true
  }
} );

/// Propriedades do protótipo
Object.oCreate( Field, m.Environment, {
  // Plano de fundo
  background: {
    value: () => new PIXI.Sprite( PIXI.utils.TextureCache[ 'the-field' ] ), writable: true, enumerable: true
  },
  // Grades
  grids: {
    value: {}, writable: true, enumerable: true
  },
  // Divisória
  boundary: {
    value: undefined, writable: true, enumerable: true
  },
  // Coloca carta no ambiente
  put: {
    value: function ( card, slotName ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( card instanceof m.Being );
        m.oAssert( typeof slotName == 'string' && slotName.length == 2 );
      }

      // Casa alvo
      var slot = this.grids[ card.owner.parity ].slots.find( slot => slot.name.endsWith( slotName ) );

      // Não coloca carta caso outra já exista na casa alvo
      if( slot.card ) return false;

      // Prepara carta para ser retirada do rol, caso ela esteja lá
      var pool = card.isAt( m.Pool );
      if( pool ) pool.withdraw( card );

      // Adapta o tamanho da carta para o da casa
      for( let size of [ 'width', 'height' ] ) card[ size ] = slot[ size ];

      // Sempre exibe o título e subtítulo da carta
      for( let section of [ 'heading', 'footer' ] ) card.body.front[ section ].visible = true;

      // Desvincula carta de casa, caso esta seja uma vinculante
      if( card.slot?.attachments ) card.slot.detach( card );

      // Remove referência à carta em sua casa antiga
      if( card.slot ) card.slot.card = null;

      // Captura relação entre carta e sua nova casa
      [ card.slot, slot.card ] = [ slot, card ];

      // Ativa carta
      card.activity = 'active';

      // Vincula carta à casa
      slot.attach( card );

      // Inseri carta na casa
      return slot.addChild( card );
    },
    enumerable: true
  },
  // Retira carta do ambiente
  withdraw: {
    value: function ( card ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( card instanceof m.Card );

      // Não executa função caso carta não esteja no campo
      if( !card.isAt( m.Field ) ) return false;

      // Retira carta da casa
      card.slot.removeChild( card );

      // Desvincula carta da casa
      card.slot.detach( card );

      // Alheia carta
      card.activity = 'unlinked';

      // Remove relação entre carta e sua nova casa
      card.slot = card.slot.card = null;

      // Retorna carta retirada
      return card;
    },
    enumerable: true
  }
} );
