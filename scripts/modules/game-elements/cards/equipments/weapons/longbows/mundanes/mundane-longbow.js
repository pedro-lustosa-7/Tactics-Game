// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneLongbow = function ( config ) {
  // Iniciação de propriedades
  MundaneLongbow.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-longbow`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Longbow.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneLongbow.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Longbow.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneLongbow );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Arco Longo';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Ainda que sejam os arcos mundanos mais letais já feitos, o uso de arcos longos demanda substancial força física.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneLongbow.gridOrder = m.data.cards.equipments.push( MundaneLongbow ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneLongbow.prototype = Object.create( m.Longbow.prototype, {
  // Construtor
  constructor: { value: MundaneLongbow }
} );
