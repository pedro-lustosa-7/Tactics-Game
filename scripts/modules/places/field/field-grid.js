/*** Módulos ***/

import * as m from '../../../modules.js';

/* Identificadores */

// Base do módulo
export const FieldGrid = function ( config ) {
  /* Propriedades de iniciação */

  // Nome
  if( !( this.name = config.name ) ) m.messages.error.falsyArgument( 'name' );

  // Paridade
  if( ![ 'odd', 'even' ].includes( config.parity ) ) throw new Error( 'Argument "parity" must be "odd" or "even".' );

  // Casas
  this.slots =
    ( function() {
      var namePrefix = 'F' + ( config.parity == 'odd' ? '1' : '2' ),
          fieldSlots = [];

      for( let row = 1, charCode = 65; row <= FieldGrid.rows; row++, charCode++ ) {
        for( let column = 1; column <= FieldGrid.columns; column++ ) {
          fieldSlots.push( new m.FieldSlot( { name: namePrefix + '-' + String.fromCharCode( charCode ) + column } ) );
        }
      }
      return fieldSlots;
    } )()
};

// Propriedades iniciais
Object.defineProperties( FieldGrid, {
  // Fileiras da grade
  rows: {
    value: 2, enumerable: true
  },
  // Colunas da grade
  columns: {
    value: 4, enumerable: true
  }
} );

// Propriedades do protótipo
Object.defineProperties( FieldGrid.prototype, {
  // Nome da grade
  name: {
    value: '', writable: true, enumerable: true
  },
  // Fileiras da grade
  rows: {
    value: FieldGrid.rows, enumerable: true
  },
  // Colunas da grade
  columns: {
    value: FieldGrid.columns, enumerable: true
  },
  // Paridade da grade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Casas da grade
  slots: {
    value: [], writable: true, enumerable: true
  }
} );
