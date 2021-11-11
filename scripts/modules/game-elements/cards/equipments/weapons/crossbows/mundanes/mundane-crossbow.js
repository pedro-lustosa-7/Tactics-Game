// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneCrossbow = function ( config ) {
  // Iniciação de propriedades
  MundaneCrossbow.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-crossbow`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Crossbow.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneCrossbow.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Crossbow.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneCrossbow );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Besta';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Bestas não podem ser disparadas tão rapidamente quanto arcos e fundas, mas seus tiros costumam ser mais potentes, e elas podem ser facilmente usadas por leigos.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneCrossbow.gridOrder = m.data.cards.equipments.push( MundaneCrossbow ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneCrossbow.prototype = Object.create( m.Crossbow.prototype, {
  // Construtor
  constructor: { value: MundaneCrossbow }
} );
