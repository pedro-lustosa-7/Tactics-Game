// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneHalberd = function ( config ) {
  // Iniciação de propriedades
  MundaneHalberd.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-halberd`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Halberd.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneHalberd.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Halberd.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneHalberd );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Alabarda';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Alabardas costumam ser portadas por lanceiros experientes, e são temidas tanto por sua capacidade de corte quanto por sua capacidade de perfuração.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneHalberd.gridOrder = m.data.cards.equipments.push( MundaneHalberd ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneHalberd.prototype = Object.create( m.Halberd.prototype, {
  // Construtor
  constructor: { value: MundaneHalberd }
} );
