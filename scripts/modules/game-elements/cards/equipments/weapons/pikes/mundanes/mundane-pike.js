// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundanePike = function ( config ) {
  // Iniciação de propriedades
  MundanePike.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-pike`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Pike.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundanePike.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Pike.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundanePike );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Pique';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'A vantagem dos piques está na formação enfileirada de seus combatentes, em que um piqueiro resguarda de ataques seu ladeado.';
  }

  // Ordem inicial das variações desta carta na grade
  MundanePike.gridOrder = m.data.cards.equipments.push( MundanePike ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundanePike.prototype = Object.create( m.Pike.prototype, {
  // Construtor
  constructor: { value: MundanePike }
} );
