// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneWarHammer = function ( config ) {
  // Iniciação de propriedades
  MundaneWarHammer.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-war-hammer`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WarHammer.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneWarHammer.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WarHammer.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneWarHammer );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Martelo de Guerra';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Martelos de guerra foram projetados para destruir armaduras pesadas – e quem quer que as esteja trajando.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneWarHammer.gridOrder = m.data.cards.equipments.push( MundaneWarHammer ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneWarHammer.prototype = Object.create( m.WarHammer.prototype, {
  // Construtor
  constructor: { value: MundaneWarHammer }
} );
