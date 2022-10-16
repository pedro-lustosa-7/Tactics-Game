// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Field = function ( config = {} ) {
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
    odd: new m.CardGrid( { owner: owners.odd, environment: this } ),
    even: new m.CardGrid( { owner: owners.even, environment: this } )
  }

  //// Posicionamento
  grids.odd.position.set( this.width * .5 - grids.odd.width * .5, Field.paddingY );
  grids.even.position.set( this.width * .5 - grids.even.width * .5, this.height - ( grids.even.height + Field.paddingY ) );

  //// Vinculações
  for( let parity in grids ) {
    // Vincula grade com seu dono
    owners[ parity ].fieldGrid = grids[ parity ];

    // Inseri grade no campo
    this.addChild( grids[ parity ] );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Letra identificadora
  Field.charId = 'F';

  // Preenchimento vertical
  Field.paddingY = 30;

  // Largura de casas
  Field.slotWidth = m.Card.sizes.fieldSlot.width;

  // Altura de casas
  Field.slotHeight = m.Card.sizes.fieldSlot.height;

  // Espessura de bordas de casas
  Field.slotBorderSize = 2;

  // Espaçamento horizontal entre casas
  Field.slotMarginX = 38;

  // Espaçamento vertical entre casas
  Field.slotMarginY = 19;

  // Quantidade de fileiras de grades
  Field.gridRowsQuantity = 2;

  // Quantidade de colunas de grades
  Field.gridColumnsQuantity = 4;

  // Largura de grades
  Field.gridWidth = ( Field.slotWidth + Field.slotMarginX ) * Field.gridColumnsQuantity - Field.slotMarginX + Field.slotBorderSize * 2;

  // Altura de grades
  Field.gridHeight = ( Field.slotHeight + Field.slotMarginY ) * Field.gridRowsQuantity - Field.slotMarginY + Field.slotBorderSize * 2;

  // Iniciação de propriedades
  Field.init = function ( field ) {
    // Chama 'init' ascendente
    m.Environment.init( field );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( field instanceof Field );

    // Atribuição de propriedades iniciais

    /// Plano de fundo
    field.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'the-field' ] );

    /// Grades
    field.grids = {};

    /// Coloca carta no ambiente
    field.put = function ( card, slotName ) {
      // Identificadores
      var deck = card.deck ?? card.summoner.deck,
          slot = this.grids[ deck.owner.parity ].slots.find( slot => slot.name.endsWith( slotName ) );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( card instanceof m.Being );
        m.oAssert( typeof slotName == 'string' && [ 2, 5 ].includes( slotName.length ) );
      }

      // Não coloca carta caso outra já exista na casa alvo
      if( slot.card ) return false;

      // Retira carta do ambiente em que estiver, se aplicável
      if( card.slot ) card.slot.environment instanceof Field ? this.remove( card ) : deck.owner.pool.remove( card );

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
    }

    /// Remove carta no ambiente
    field.remove = function ( card ) {
      // Identificadores
      var deck = card.deck ?? card.summoner.deck,
          fieldGridCards = this.grids[ deck.owner.parity ].cards;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( card instanceof m.Being );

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
    }

    /// Remove cartas no ambiente
    field.clear = function ( ...gridsParity ) {
      // Identificadores
      var gridsParity = gridsParity.length ? gridsParity : [ 'odd', 'even' ],
          removedCards = [];

      // Validação
      if( m.app.isInDevelopment ) gridsParity.every( parity => parity in this.grids );

      // Itera por paridades das grades miradas
      for( let parity of gridsParity ) {
        // Itera por casas da grade alvo
        for( let slot of this.grids[ parity ].slots ) {
          // Filtra casas sem uma carta
          if( !slot.card ) continue;

          // Inativa carta e a adiciona à lista de cartas removidas
          removedCards.push( slot.card.inactivate( 'suspended' ) );
        }
      }

      // Retorna cartas removidas
      return removedCards;
    }
  }
}

/// Propriedades do protótipo
Field.prototype = Object.create( m.Environment.prototype, {
  // Construtor
  constructor: { value: Field }
} );
