// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Field = function ( config = {} ) {
  // Iniciação de propriedades
  Field.init( this );

  // Identificadores
  var { owners } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( Object.values( owners ).every( owner => owner instanceof m.Player ) );

  // Superconstrutor
  m.Environment.call( this, config );

  // Configurações pós-superconstrutor

  /// Inserção do plano de fundo
  this.addChild( this.background );

  /// Configurações das grades
  gridsConfig: {
    // Geração
    let grids = this.grids = {
      odd: new m.CardGrid( {
        name: 'field-odd-grid',
        owner: owners.odd,
        environment: this,
        rows: Field.gridRowsQuantity,
        columns: Field.gridColumnsQuantity,
        namePrefix: Field.charId + 1
      } ),
      even: new m.CardGrid( {
        name: 'field-even-grid',
        owner: owners.even,
        environment: this,
        rows: Field.gridRowsQuantity,
        columns: Field.gridColumnsQuantity,
        namePrefix: Field.charId + 2
      } )
    };

    // Posicionamento

    /// Grade ímpar
    grids.odd.position.set( this.width * .5 - grids.odd.width * .5, Field.paddingY );

    /// Grade par
    grids.even.position.set( this.width * .5 - grids.even.width * .5, this.height - ( grids.even.height + Field.paddingY ) );

    // Itera por grades
    for( let parity in grids ) {
      // Vincula grade com seu dono
      owners[ parity ].fieldGrid = grids[ parity ];

      // Inseri grade no campo
      this.addChild( grids[ parity ] );
    }
  }

  /// Configurações da divisória
  dividerConfig: {
    // Geração e inserção
    let divider = this.divider = this.addChild( new m.CardGrid( {
      name: 'divider-grid',
      environment: this,
      rows: 1,
      columns: Field.gridColumnsQuantity
    } ) );

    // Posicionamento
    divider.position.set( this.grids.odd.x, this.height * .5 - m.EngagementZone.height * .5 );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Letra identificadora
  Field.charId = 'F';

  // Preenchimento vertical
  Field.paddingY = 30;

  // Quantidade de fileiras de grades
  Field.gridRowsQuantity = 2;

  // Quantidade de colunas de grades
  Field.gridColumnsQuantity = 4;

  // Espaçamento horizontal entre casas
  Field.slotMarginX = 38;

  // Espaçamento vertical entre casas
  Field.slotMarginY = 19;

  // Iniciação de propriedades
  Field.init = function ( field ) {
    // Chama 'init' ascendente
    m.Environment.init( field );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( field instanceof Field );

    // Atribuição de propriedades iniciais

    /// Nome
    field.name = 'field';

    /// Plano de fundo
    field.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'the-field' ] );

    /// Grades
    field.grids = {};

    /// Divisória
    field.divider = undefined;

    /// Coloca carta no ambiente
    field.put = function ( card, slotName ) {
      // Identificadores
      var deck = card.deck ?? card.summoner.deck,
          fieldSlots = this.grids[ deck.owner.parity ].slots.concat( this.divider.slots ),
          slot = fieldSlots.find( slot => slot.name.endsWith( slotName ) ),
          formerSlot = card.slot;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( card instanceof m.Being );
        m.oAssert( slotName && typeof slotName == 'string' );
        m.oAssert( slot instanceof m.FieldSlot );
      }

      // Para casas nas grades do campo, não coloca carta caso outra já exista na casa alvo
      if( slot.card ) return false;

      // Para zonas de engajamento, não coloca carta caso zona de engajamento já tenha alcançado o limite de cartas do jogador alvo
      if( slot.cards?.[ deck.owner.parity ].length >= m.EngagementZone.maxCards ) return false;

      // Sinaliza início da entrada de ocupante
      for( let eventTarget of [ card, slot ] ) m.events.fieldSlotCardChangeStart.enter.emit( eventTarget, { slot: slot, card: card } );

      // Retira carta do ambiente em que estiver, se aplicável
      if( card.slot ) card.slot.environment instanceof Field ? this.remove( card ) : deck.owner.pool.remove( card );

      // Define casa alvo como a em que carta está
      card.slot = slot;

      // Para casas da grade
      if( slot instanceof m.FieldGridSlot ) {
        // Altera estrutura visual da carta a ser exibida
        [ card.body.front.visible, card.body.symbol.visible ] = [ true, false ];

        // Adapta o tamanho da carta para o da casa
        card.toSize( 'fieldSlot' );

        // Altera estilo de casa para indicar que está ocupada
        slot.toStyle( 'inUse' );

        // Adiciona carta ao arranjo de cartas em sua grade
        this.grids[ deck.owner.parity ].cards.push( card );

        // Define carta como a que ocupa casa alvo
        slot.card = card;
      }

      // Para zonas de engajamento
      else if( slot instanceof m.EngagementZone ) {
        // Altera estrutura visual da carta a ser exibida
        [ card.body.front.visible, card.body.symbol.visible ] = [ false, true ];

        // Adapta o tamanho da carta para o da zona de engajamento
        card.toSize( 'engagementZone' );

        // Adiciona carta aos arranjos pertinentes da divisória
        for( let cardsArray of [ this.divider.cards, slot.cards, slot.cards[ deck.owner.parity ] ] ) cardsArray.push( card );

        // Atualiza posição e tamanho de cartas do jogador alvo na zona de engajamento alvo
        slot.updateCards( deck.owner.parity );
      }

      // Inseri carta na casa
      slot.addChild( card );

      // Sinaliza fim da entrada de ocupante
      for( let eventTarget of [ card, slot ] ) m.events.fieldSlotCardChangeEnd.enter.emit( eventTarget, { formerSlot: formerSlot } );

      // Retorna carta
      return card;
    }

    /// Remove carta no ambiente
    field.remove = function ( card ) {
      // Identificadores
      var deck = card.deck ?? card.summoner.deck,
          fieldSlots = this.grids[ deck.owner.parity ].slots.concat( this.divider.slots ),
          slot = fieldSlots.find( slot => card.slot == slot );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( card instanceof m.Being );

      // Não executa função caso carta não esteja no campo
      if( !slot ) return false;

      // Sinaliza início da saída de ocupante
      for( let eventTarget of [ card, slot ] ) m.events.fieldSlotCardChangeStart.leave.emit( eventTarget );

      // Retira carta da casa
      slot.removeChild( card );

      // Para casas da grade
      if( slot instanceof m.FieldGridSlot ) {
        // Altera estilo de casa para indicar que está vazia
        slot.toStyle( 'empty' );

        // Retira carta do arranjo de cartas em sua grade
        this.grids[ deck.owner.parity ].cards.splice( this.grids[ deck.owner.parity ].cards.indexOf( card ), 1 );

        // Remove relação de casa com sua carta
        slot.card =  null;
      }

      // Para zonas de engajamento
      else if( slot instanceof m.EngagementZone ) {
        // Retira carta dos arranjos pertinentes da divisória
        for( let cardsArray of [ this.divider.cards, slot.cards, slot.cards[ deck.owner.parity ] ] ) cardsArray.splice( cardsArray.indexOf( card ), 1 );

        // Atualiza posição e tamanho de cartas do jogador alvo na zona de engajamento alvo
        slot.updateCards( deck.owner.parity );

        // Restaura dimensões originais do símbolo da carta
        card.body.symbol.scale.set( 1 );
      }

      // Remove relação de carta com sua casa
      card.slot = null;

      // Sinaliza fim da saída de ocupante
      for( let eventTarget of [ card, slot ] ) m.events.fieldSlotCardChangeEnd.leave.emit( eventTarget, { formerSlot: slot, formerCard: card } );

      // Retorna carta retirada
      return card;
    }

    /// Remove cartas no ambiente
    field.clear = function ( ...parities ) {
      // Identificadores
      var parities = parities.length ? parities : [ 'odd', 'even' ],
          removedCards = [];

      // Validação
      if( m.app.isInDevelopment ) parities.every( parity => [ 'odd', 'even' ].includes( parity ) );

      // Itera por paridades passadas
      for( let parity of parities ) {
        // Identificadores
        let targetCards = this.grids[ parity ].cards.concat( this.divider.slots.flatMap( slot => slot.cards[ parity ] ) );

        // Remove cartas da paridade alvo, e as adiciona ao arranjo de cartas removidas
        for( let card of targetCards ) removedCards.push( card.inactivate( 'suspended' ) );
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
