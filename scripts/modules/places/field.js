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
    odd: new m.FieldGrid( { name: 'odd-grid', parity: 'odd' } ),
    even: new m.FieldGrid( { name: 'even-grid', parity: 'even' } )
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
  // Fileiras
  rows: {
    value: 4, enumerable: true
  },
  // Colunas
  columns: {
    value: 8, enumerable: true
  },
  // Largura da casa
  slotWidth: {
    value: 106, enumerable: true
  },
  // Altura da casa
  slotHeight: {
    value: 148, enumerable: true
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
