// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneFalchion = function ( config ) {
  // Iniciação de propriedades
  MundaneFalchion.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-falchion`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Falchion.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneFalchion.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Falchion.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneFalchion );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Alfange';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Em batalhas, alfanges costumam ser usadas como armas de contingência, geralmente por os que preferem não estar em engajamentos próximos se puderem evitar.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneFalchion.gridOrder = m.data.cards.equipments.push( MundaneFalchion ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneFalchion.prototype = Object.create( m.Falchion.prototype, {
  // Construtor
  constructor: { value: MundaneFalchion }
} );
