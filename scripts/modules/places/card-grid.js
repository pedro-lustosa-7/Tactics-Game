// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const CardGrid = function ( config ) {
  // Validação
  if( !config.name ) m.messages.error.falsyArgument( 'name' );
  if( ![ 'odd', 'even' ].includes( config.parity ) ) throw new Error( 'Argument "parity" must be "odd" or "even".' );
  if( ![ m.Field ].includes( config.environment ) ) throw new Error( 'Argument "environment" must be Field.' );

  // Superconstrutor
  PIXI.Container.call( this );

  // Identificadores
  var environment = config.environment;

  // Atribuição de propriedades

  /// Nome, paridade
  for( let configName of [ 'name', 'parity' ] ) this[ configName ] = config[ configName ];

  /// Fileiras
  var [ rowsAmount, gridRows ] = [ environment.rowsAmount, {} ];
  if( environment == m.Field ) rowsAmount = rowsAmount / 2;

  for( let row = 65; row <= 64 + rowsAmount; row++ ) gridRows[ String.fromCharCode( row ) ] = [];

  this.rows = gridRows;

  /// Colunas
  var [ columnsAmount, gridColumns ] = [ environment.columnsAmount, {} ];
  if( environment == m.Field ) columnsAmount = columnsAmount / 2;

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
          let slot = new m.CardSlot( {
            name: namePrefix + '-' + String.fromCharCode( charCode ) + column, width: environment.slotWidth, height: environment.slotHeight, style: 'styleInactive'
          } );

          // Posicionamento da casa
          slot.position.set(
            slot.width * ( column - 1 ) + environment.slotMarginX * ( column - 1 ),
            slot.height * ( row - 1 ) + environment.slotMarginY * ( row - 1 )
          );

          // Captura da casa
          this.rows[ String.fromCharCode( charCode ) ].push( slot );
          this.columns[ column ].push( slot );
          slotsArray.push( slot );

          // Inseri casa na grade
          this.addChild( slot );
        }
      }

      // Captura das casas
      return slotsArray;
    } ).call( this );
  console.log( this );
}

/// Propriedades do protótipo
CardGrid.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: CardGrid, enumerable: true
  },
  // Nome da grade
  name: {
    value: '', writable: true, enumerable: true
  },
  // Paridade da grade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Fileiras da grade
  rows: {
    value: {}, writable: true, enumerable: true
  },
  // Colunas da grade
  columns: {
    value: {}, writable: true, enumerable: true
  },
  // Casas da grade
  slots: {
    value: [], writable: true, enumerable: true
  }
} );
