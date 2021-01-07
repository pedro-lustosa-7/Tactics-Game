// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const CardGrid = function ( config ) {
  // Identificadores
  var [ name, owner, environment ] = [ config.name, config.owner, config.environment ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( owner instanceof m.Player, 'Argument "owner" must be an instance of Player.' );
    m.oAssert( [ m.Field, m.Table, m.Reserve ].includes( environment ), 'Argument "environment" must be Field, Table or Reserve.' );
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
  this.parity = this.owner.parity;

  /// Fileiras
  var [ rowsAmount, gridRows ] = [ environment.rowsAmount, {} ];
  if( environment == m.Field ) rowsAmount = rowsAmount / 2;

  for( let row = 65; row <= 64 + rowsAmount; row++ ) gridRows[ String.fromCharCode( row ) ] = [];

  this.rows = gridRows;

  /// Colunas
  var [ columnsAmount, gridColumns ] = [ environment.columnsAmount, {} ];

  for( let column = 1; column <= columnsAmount; column++ ) gridColumns[ column ] = [];

  this.columns = gridColumns;

  /// Casas
  this.slots =
    ( function() {
      // Configurações padrão
      var slotsArray = [],
          namePrefix = environment.charId + ( this.parity == 'odd' ? '1' : '2' ),
          fromCharCode = 65,
          toNextCharCode = (char) => ++char;

      // Ajusta configurações para que casas da grade continuem sendo distribuídas de cima para baixo caso condicional seja atendida
      if( environment == m.Field && this.parity == 'odd' ) {
        fromCharCode = 64 + rowsAmount;
        toNextCharCode = (char) => --char;
      }

      // Criação e inserção das casas
      for( let row = 1, charCode = fromCharCode; row <= rowsAmount; row++, charCode = toNextCharCode( charCode ) ) {
        for( let column = 1; column <= columnsAmount; column++ ) {
          // Gera casa
          let rowChar = String.fromCharCode( charCode ),
              slot = new m.CardSlot( {
                name: namePrefix + '-' + rowChar + column, owner: this.owner, width: environment.slotWidth, height: environment.slotHeight, style: 'inactive'
              } );

          // Posicionamento da casa
          slot.position.set(
            slot.width * ( column - 1 ) + environment.slotMarginX * ( column - 1 ),
            slot.height * ( row - 1 ) + environment.slotMarginY * ( row - 1 )
          );

          // Captura da casa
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

/// Propriedades do protótipo
CardGrid.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: CardGrid, enumerable: true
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
  // Fileiras
  rows: {
    value: {}, writable: true, enumerable: true
  },
  // Colunas
  columns: {
    value: {}, writable: true, enumerable: true
  },
  // Casas
  slots: {
    value: [], writable: true, enumerable: true
  }
} );
