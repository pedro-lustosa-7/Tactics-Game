// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const CardGrid = function ( config ) {
  // Iniciação de propriedades
  CardGrid.init( this );

  // Identificadores
  var [ name, owner, environment ] = [ config.name, config.owner, config.environment ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( owner instanceof m.Player );
    m.oAssert( [ m.Field, m.Table, m.Reserve ].includes( environment ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  if( name ) this.name = name
  else if( environment == m.Field ) this.name = `${ environment.name }-${ owner.parity }-grid`
  else this.name = `${ owner.parity }-${ environment.name }-grid`;

  /// Dono
  this.owner = owner;

  /// Paridade
  this.parity = owner.parity;

  /// Fileiras

  //// Definição do nome de fileiras
  var [ rowsAmount, gridRows ] = [ environment.rowsAmount, {} ];
  if( environment == m.Field ) rowsAmount /= 2;

  for( let row = 65; row <= 64 + rowsAmount; row++ ) gridRows[ String.fromCharCode( row ) ] = [];

  //// Atribuição do nome de fileiras
  this.rows = gridRows;

  /// Colunas

  //// Definição do nome de colunas
  var [ columnsAmount, gridColumns ] = [ environment.columnsAmount, {} ];

  for( let column = 1; column <= columnsAmount; column++ ) gridColumns[ column ] = [];

  //// Atribuição do nome de colunas
  this.columns = gridColumns;

  /// Casas
  this.slots =
    ( function() {
      // Configurações padrão
      var slotsArray = [],
          namePrefix = environment.charId + ( this.parity == 'odd' ? '1' : '2' ),
          slotStyle = environment == m.Reserve ? 'withdrawn' : 'empty',
          [ fromCharCode, toNextCharCode ] = [ 65, (char) => ++char ];

      // Ajusta configurações para que casas da grade continuem sendo distribuídas de cima para baixo caso condicional seja atendida
      if( environment == m.Field && this.parity == 'odd' ) [ fromCharCode, toNextCharCode ] = [ 64 + rowsAmount, (char) => --char ];

      // Criação e inserção das casas
      for( let row = 1, charCode = fromCharCode; row <= rowsAmount; row++, charCode = toNextCharCode( charCode ) ) {
        for( let column = 1; column <= columnsAmount; column++ ) {
          // Gera casa
          let rowChar = String.fromCharCode( charCode ),
              slot = new m.CardSlot( {
                name: namePrefix + '-' + rowChar + column, owner: this.owner, environment: environment, style: slotStyle
              } );

          // Posiciona casa
          slot.position.set(
            slot.width * ( column - 1 ) + environment.slotMarginX * ( column - 1 ),
            slot.height * ( row - 1 ) + environment.slotMarginY * ( row - 1 )
          );

          // Captura casa
          this.rows[ rowChar ].push( slot );
          this.columns[ column ].push( slot );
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
Object.defineProperties( CardGrid, {
  // Iniciação de propriedades
  init: {
    value: function ( cardGrid ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( cardGrid instanceof CardGrid );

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
} );

/// Propriedades do protótipo
CardGrid.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CardGrid }
} );
