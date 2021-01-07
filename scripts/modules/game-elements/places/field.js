// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Field = function ( config ) {
  // Identificadores
  var [ name, owners ] = [ config.name, config.owners ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( owners.odd instanceof m.Player && owners.even instanceof m.Player,
               'Argument "owners" must contains the keys "odd" and "even", whose values must be an instance of Player.' );
  }

  // Superconstrutor
  PIXI.Sprite.call( this, PIXI.utils.TextureCache[ 'the-field' ] );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = name || 'field';

  /// Grades

  //// Geração
  var grids = this.grids = {
    odd: new m.CardGrid( { owner: owners.odd, environment: Field } ),
    even: new m.CardGrid( { owner: owners.even, environment: Field } )
  }

  //// Posicionamento
  grids.odd.position.set( this.width * .5 - grids.odd.width * .5, Field.paddingY );
  grids.even.position.set( this.width * .5 - grids.even.width * .5, this.height - ( grids.even.height + Field.paddingY ) );

  //// Inclusão no campo
  for( let parity in grids ) this.addChild( grids[ parity ] );

  /// Divisória

  //// Geração
  var boundary = this.boundary = new PIXI.Rectangle( 0, 0, grids.odd.width, grids.odd.height / 2 );

  //// Posicionamento
  boundary.x = this.width * .5 - boundary.width * .5;
  boundary.y = this.height * .5 - boundary.height * .5;
}

/// Propriedades iniciais
Object.defineProperties( Field, {
  // Nome
  name: {
    value: 'field', enumerable: true
  },
  // Letra identificadora
  charId: {
    value: 'F', enumerable: true
  },
  // Quantidade de fileiras
  rowsAmount: {
    value: 4, enumerable: true
  },
  // Quantidade de colunas
  columnsAmount: {
    value: 4, enumerable: true
  },
  // Preenchimento vertical
  paddingY: {
    value: 30, enumerable: true
  },
  // Largura de casas
  slotWidth: {
    value: 106, enumerable: true
  },
  // Altura de casas
  slotHeight: {
    value: 148, enumerable: true
  },
  // Espaçamento horizontal entre casas
  slotMarginX: {
    value: 39.6, enumerable: true
  },
  // Espaçamento vertical entre casas
  slotMarginY: {
    value: 15, enumerable: true
  }
} );

/// Propriedades do protótipo
Field.prototype = Object.create( PIXI.Sprite.prototype, {
  // Construtor
  constructor: {
    value: Field, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Grades
  grids: {
    value: {}, writable: true, enumerable: true
  },
  // Divisória
  boundary: {
    value: undefined, writable: true, enumerable: true
  }
} );
