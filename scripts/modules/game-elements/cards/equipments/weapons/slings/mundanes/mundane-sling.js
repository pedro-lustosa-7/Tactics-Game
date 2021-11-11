// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneSling = function ( config ) {
  // Iniciação de propriedades
  MundaneSling.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-sling`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Sling.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneSling.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Sling.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneSling );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Funda';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Comumente, atiradores precisam praticar o uso da funda durante anos até estarem aptos a usá-la com eficácia no combate. Seus seixos, porém, em muitos casos são mais letais do que flechas.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneSling.gridOrder = m.data.cards.equipments.push( MundaneSling ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneSling.prototype = Object.create( m.Sling.prototype, {
  // Construtor
  constructor: { value: MundaneSling }
} );
