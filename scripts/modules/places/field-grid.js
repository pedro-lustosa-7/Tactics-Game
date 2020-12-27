// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const FieldGrid = function ( config ) {
  // Validação
  if( !config.name ) m.messages.error.falsyArgument( 'name' );
  if( ![ 'odd', 'even' ].includes( config.parity ) ) throw new Error( 'Argument "parity" must be "odd" or "even".' );

  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades

  /// Por iteração
  for( let configName of [ 'name', 'parity' ] ) this[ configName ] = config[ configName ];

  /// Casas
  this.slots =
    ( function () {
      var slotFields = [];

      // Configurações da casa segundo paridade
      switch( this.parity ) {
        case 'odd':
          var [ namePrefix, fromCharCode, toNextCharCode ] = [ 'F1', 66, (char) => --char ];
          break;
        case 'even':
          var [ namePrefix, fromCharCode, toNextCharCode ] = [ 'F2', 65, (char) => ++char ];
      }

      // Criação e inserção das casas
      for( let row = 1, charCode = fromCharCode; row <= this.rows; row++, charCode = toNextCharCode( charCode ) ) {
        for( let column = 1; column <= this.columns; column++ ) {
          // Gera casa
          let slot = new m.CardSlot( {
            name: namePrefix + '-' + String.fromCharCode( charCode ) + column, width: m.Field.slotWidth, height: m.Field.slotHeight, style: 'styleInactive'
          } );

          // Posicionamento da casa
          slot.position.set(
            slot.width * ( column - 1 ) + 39.6 * ( column - 1 ), slot.height * ( row - 1 ) + 15 * ( row - 1 )
          );

          // Inseri casa na grade e em seu arranjo
          this.addChild( slot );
          slotFields.push( slot );
        }
      }
      // Captura das casas
      return slotFields;
    } ).call( this );
}

/// Propriedades iniciais
Object.defineProperties( FieldGrid, {
  // Fileiras da grade
  rows: {
    value: m.Field.rows / 2, enumerable: true
  },
  // Colunas da grade
  columns: {
    value: m.Field.columns / 2, enumerable: true
  }
} );

/// Propriedades do protótipo
FieldGrid.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: FieldGrid, enumerable: true
  },
  // Nome da grade
  name: {
    value: '', writable: true, enumerable: true
  },
  // Paridade da grade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Casas da grade
  slots: {
    value: [], writable: true, enumerable: true
  },
  // Fileiras da grade
  rows: {
    value: FieldGrid.rows, enumerable: true
  },
  // Colunas da grade
  columns: {
    value: FieldGrid.columns, enumerable: true
  }
} );
