// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Field = function ( config ) {
  // Iniciação de propriedades
  Field.init( this );

  // Identificadores
  var { name, owners } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( Object.keys( owners ).every( parity => owners[ parity ] instanceof m.Player ) );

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
    // Vincula grade com seu dono
    owners[ parity ].fieldGrid = grids[ parity ];

    // Inseri grade no campo
    this.addChild( grids[ parity ] );
  }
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
    value: m.Card.sizes.fieldSlot.width, enumerable: true
  },
  // Altura de casas
  slotHeight: {
    value: m.Card.sizes.fieldSlot.height, enumerable: true
  },
  // Espaçamento horizontal entre casas
  slotMarginX: {
    value: 38, enumerable: true
  },
  // Espaçamento vertical entre casas
  slotMarginY: {
    value: 19, enumerable: true
  },
  // Largura de grades
  gridWidth: {
    value: 38, enumerable: true
  },
  // Altura de grades
  gridHeight: {
    value: 19, enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function ( field ) {
      // Chama 'init' ascendente
      m.Environment.init( field );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( field instanceof Field );

      // Atribuição de propriedades iniciais

      /// Plano de fundo
      field.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'the-field' ] );

      /// Grades
      field.grids = {};

      /// Coloca carta em dada casa do ambiente
      field.put = function ( card, slotName ) {
        // Identificadores
        var [ formerSlot, deck ] = [ card.slot, card.deck ?? card.caller.deck ],
            slot = this.grids[ deck.owner.parity ].slots.find( slot => slot.name.endsWith( slotName ) );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( card instanceof m.Being );
          m.oAssert( typeof slotName == 'string' && slotName.length == 2 );
        }

        // Não coloca carta caso outra já exista na casa alvo
        if( slot.card ) return false;

        // Retira carta do ambiente em que estiver, se aplicável
        if( !this.remove( card ) && card.deck ) deck.owner.pool.remove( card );

        // Adapta o tamanho da carta para o da casa
        card.toSize( 'fieldSlot' );

        // Captura relação entre carta e sua nova casa
        [ card.slot, slot.card ] = [ slot, card ];

        // Adiciona carta à lista de cartas em sua grade
        this.grids[ deck.owner.parity ].cards.push( card );

        // Vincula carta à casa
        slot.attach( card );

        // Inseri carta na casa
        slot.addChild( card );

        // Altera estilo de casa para indicar que está ocupada
        slot.toStyle( 'inUse' );

        // Retorna carta
        return card;
      };

      /// Remove carta do ambiente
      field.remove = function ( card ) {
        // Identificadores
        var deck = card.deck ?? card.caller.deck,
            fieldGridCards = this.grids[ deck.owner.parity ].cards;

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( card instanceof m.Card );

        // Não executa função caso carta não esteja em sua grade
        if( !fieldGridCards.includes( card ) ) return false;

        // Retira carta da casa
        card.slot.removeChild( card );

        // Desvincula carta da casa
        card.slot.detach( card );

        // Retira carta da lista de cartas em sua grade
        fieldGridCards.splice( fieldGridCards.indexOf( card ), 1 );

        // Altera estilo de casa para indicar que está vazia
        card.slot.toStyle( 'empty' );

        // Remove relação entre carta e sua casa
        card.slot = card.slot.card = null;

        // Retorna carta retirada
        return card;
      };

      /// Suspende cartas em grades do campo
      field.clear = function ( ...gridsParity ) {
        // Identificadores
        var [ gridsParity, removedCards ] = [ gridsParity.length ? gridsParity : [ 'odd', 'even' ], [] ];

        // Validação
        if( m.app.isInDevelopment ) gridsParity.every( parity => parity in this.grids );

        // Limpeza das grades
        for( let parity of gridsParity ) {
          for( let slot of this.grids[ parity ].slots ) {
            // Filtra apenas casas com uma carta
            if( !slot.card ) continue;

            // Suspende carta e a adiciona à lista de cartas removidas
            removedCards.push( slot.card.inactivate( 'suspended' ) );
          }
        }

        // Retorna cartas removidas
        return removedCards;
      };
    }
  }
} );

/// Propriedades do protótipo
Field.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Field }
} );
