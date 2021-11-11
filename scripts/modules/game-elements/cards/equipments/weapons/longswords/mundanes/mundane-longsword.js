// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneLongsword = function ( config ) {
  // Iniciação de propriedades
  MundaneLongsword.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-longsword`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Longsword.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneLongsword.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Longsword.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneLongsword );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Montante';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Um montante habilmente manejado desmembra facilmente qualquer um sem proteção adequada.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneLongsword.gridOrder = m.data.cards.equipments.push( MundaneLongsword ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneLongsword.prototype = Object.create( m.Longsword.prototype, {
  // Construtor
  constructor: { value: MundaneLongsword }
} );
