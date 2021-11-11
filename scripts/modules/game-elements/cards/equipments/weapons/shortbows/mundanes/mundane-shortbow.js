// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneShortbow = function ( config ) {
  // Iniciação de propriedades
  MundaneShortbow.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-shortbow`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Shortbow.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneShortbow.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Shortbow.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneShortbow );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Arco Curto';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Arcos curtos são armas de confecção relativamente simples, mas demandam força e muita prática para serem usados com eficácia.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneShortbow.gridOrder = m.data.cards.equipments.push( MundaneShortbow ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneShortbow.prototype = Object.create( m.Shortbow.prototype, {
  // Construtor
  constructor: { value: MundaneShortbow }
} );
