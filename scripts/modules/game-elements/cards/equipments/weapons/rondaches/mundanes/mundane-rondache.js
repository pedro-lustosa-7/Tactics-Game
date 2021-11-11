// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneRondache = function ( config ) {
  // Iniciação de propriedades
  MundaneRondache.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-rondache`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Rondache.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneRondache.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Rondache.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneRondache );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Rodela';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Rodelas são escudos metálicos redondos e de médio porte, que balanceam proteção e mobilidade.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneRondache.gridOrder = m.data.cards.equipments.push( MundaneRondache ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneRondache.prototype = Object.create( m.Rondache.prototype, {
  // Construtor
  constructor: { value: MundaneRondache }
} );
