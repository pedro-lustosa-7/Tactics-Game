// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Field = function ( config ) {
  // Iniciação de propriedades
  Field.init( this );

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

  //// Vinculamentos
  for( let parity in grids ) {
    // De campo com jogadores
    owners[ parity ].field = this;

    // De grade com seu dono
    owners[ parity ].fieldGrid = grids[ parity ];

    // Inserção de grades no campo
    this.addChild( grids[ parity ] );
  }

  /// Divisória

  //// Geração
  var boundary = this.boundary = new PIXI.Rectangle( 0, 0, grids.odd.width, grids.odd.height / 2 );

  //// Posicionamento
  boundary.x = this.width * .5 - boundary.width * .5;
  boundary.y = this.height * .5 - boundary.height * .5;
}

/// Propriedades do construtor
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
  },
  // Iniciação de propriedades
  init: {
    value: function ( field ) {
      // Chama 'init' ascendente
      m.Environment.init( field );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( field instanceof Field );

      // Atribuição de propriedades iniciais

      /// Plano de fundo
      field.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'the-field' ] );

      /// Grades
      field.grids = {};

      /// Divisória
      field.boundary = undefined;

      /// Coloca carta no ambiente
      field.put = function ( card, slotName ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( card instanceof m.Being );
          m.oAssert( typeof slotName == 'string' && slotName.length == 2 );
        }

        // Casa alvo
        var slot = this.grids[ card.owner.parity ].slots.find( slot => slot.name.endsWith( slotName ) );

        // Não coloca carta caso outra já exista na casa alvo
        if( slot.card ) return false;

        // Retira carta do rol, caso ela esteja lá
        var pool = card.getPlace( m.Pool );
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

        // Vincula carta à casa
        slot.attach( card );

        // Inseri carta na casa
        return slot.addChild( card );
      };

      /// Retira carta do ambiente
      field.withdraw = function ( card ) {
        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( card instanceof m.Card );

        // Não executa função caso carta não esteja no campo
        if( !card.getPlace( m.Field ) ) return false;

        // Retira carta da casa
        card.slot.removeChild( card );

        // Desvincula carta da casa
        card.slot.detach( card );

        // Remove relação entre carta e sua casa
        card.slot = card.slot.card = null;

        // Altera atividade
        card.activity = 'unlinked';

        // Retorna carta retirada
        return card;
      }
    }
  }
} );

/// Propriedades do protótipo
Field.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Field }
} );
