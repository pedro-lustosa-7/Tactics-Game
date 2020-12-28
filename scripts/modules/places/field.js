// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const Field = function ( config ) {
  // Superconstrutor
  PIXI.Sprite.call( this, PIXI.utils.TextureCache[ 'the-field' ] );

  // Atribuição de propriedades

  /// Nome
  this.name = config?.name || this.name;

  /// Grades

  //// Geração
  var grids = this.grids = {
    odd: new m.CardGrid( { name: 'odd-grid', parity: 'odd', environment: Field } ),
    even: new m.CardGrid( { name: 'even-grid', parity: 'even', environment: Field } )
  }

  //// Posicionamento
  grids.odd.position.set( this.width * .5 - grids.odd.width * .5, 30 );
  grids.even.position.set( this.width * .5 - grids.even.width * .5, this.height - ( grids.even.height + 30 ) );

  //// Inclusão no campo
  for( let parity in grids ) this.addChild( grids[ parity ] );

  /// Divisória

  //// Geração
  var boundary = this.boundary = new PIXI.Rectangle( 0, 0, grids.odd.width, grids.odd.height / 2 );

  //// Posicionamento
  boundary.x = this.width * .5 - boundary.width * .5;
  boundary.y = this.height * .5 - boundary.height * .5;
}

// Propriedades iniciais
Object.defineProperties( Field, {
  // Letra indicadora do ambiente
  charId: {
    value: 'F', enumerable: true
  },
  // Quantidade de fileiras
  rowsAmount: {
    value: 4, enumerable: true
  },
  // Quantidade de colunas
  columnsAmount: {
    value: 8, enumerable: true
  },
  // Largura de casas
  slotWidth: {
    value: 106, enumerable: true
  },
  // Altura de casas
  slotHeight: {
    value: 148, enumerable: true
  },
  slotMarginX: {
    value: 39.6, enumerable: true
  },
  slotMarginY: {
    value: 15, enumerable: true
  }
} );

// Propriedades do protótipo
Field.prototype = Object.create( PIXI.Sprite.prototype, {
  // Construtor
  constructor: {
    value: Field, enumerable: true
  },
  // Nome do campo
  name: {
    value: 'field', writable: true, enumerable: true
  }
} );
