// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const CardGrid = function ( config ) {
  // Iniciação de propriedades
  CardGrid.init( this );

  // Identificadores
  var { name, owner, environment } = config,
      [ rowsAmount, columnsAmount ] = [ environment.constructor.gridRowsAmount, environment.constructor.gridColumnsAmount ],
      [ gridRows, gridColumns ] = [ {}, {} ];


  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( owner instanceof m.Player );
    m.oAssert( [ m.Field, m.Table, m.Reserve ].some( constructor => environment instanceof constructor ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name ?? ( environment instanceof m.Field ? `${ environment.name }-${ owner.parity }-grid` : `${ environment.name }-grid` );

  /// Dono
  this.owner = owner;

  /// Paridade
  this.parity = owner.parity;

  /// Fileiras

  //// Definição do nome
  for( let row = 65; row <= 64 + rowsAmount; row++ ) gridRows[ String.fromCharCode( row ) ] = [];

  //// Atribuição do nome
  this.rows = gridRows;

  /// Colunas

  //// Definição do nome
  for( let column = 1; column <= columnsAmount; column++ ) gridColumns[ column ] = [];

  //// Atribuição do nome
  this.columns = gridColumns;

  /// Casas
  this.slots =
    ( function() {
      // Configurações padrão
      var slotsArray = [],
          namePrefix = environment.constructor.charId + ( this.parity == 'odd' ? '1' : '2' ),
          [ fromCharCode, toNextCharCode ] = [ 65, (char) => ++char ];

      // Ajusta configurações para que casas da grade continuem sendo distribuídas de cima para baixo caso condicional seja atendida
      if( environment instanceof m.Field && this.parity == 'odd' ) [ fromCharCode, toNextCharCode ] = [ 64 + rowsAmount, (char) => --char ];

      // Criação e inserção das casas
      for( let row = 1, charCode = fromCharCode; row <= rowsAmount; row++, charCode = toNextCharCode( charCode ) ) {
        for( let column = 1; column <= columnsAmount; column++ ) {
          // Gera casa
          let rowChar = String.fromCharCode( charCode ),
              slot = new m.CardSlot( {
                name: namePrefix + '-' + rowChar + column, owner: this.owner, environment: environment, style: 'empty'
              } );

          // Posiciona casa
          slot.position.set(
            slot.width * ( column - 1 ) + environment.constructor.slotMarginX * ( column - 1 ),
            slot.height * ( row - 1 ) + environment.constructor.slotMarginY * ( row - 1 )
          );

          // Captura casa

          /// Nas fileiras de sua grade
          this.rows[ rowChar ].push( slot );

          /// Nas colunas de sua grade
          this.columns[ column ].push( slot );

          /// No arranjo de casas de sua grade
          slotsArray.push( slot );

          // Inseri casa na grade
          this.addChild( slot );
        }
      }

      // Captura das casas
      return slotsArray;
    } ).call( this );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CardGrid.init = function ( cardGrid ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( cardGrid instanceof CardGrid );

    // Atribuição de propriedades iniciais

    /// Nome
    cardGrid.name = '';

    /// Dono
    cardGrid.owner = null;

    /// Paridade
    cardGrid.parity = '';

    /// Fileiras
    cardGrid.rows = {};

    /// Colunas
    cardGrid.columns = {};

    /// Casas
    cardGrid.slots = [];

    /// Cartas
    cardGrid.cards = [];
  }
}

/// Propriedades do protótipo
CardGrid.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CardGrid }
} );
