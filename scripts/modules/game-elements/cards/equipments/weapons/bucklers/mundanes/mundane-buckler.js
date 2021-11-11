// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneBuckler = function ( config ) {
  // Iniciação de propriedades
  MundaneBuckler.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-buckler`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.Buckler.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneBuckler.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Buckler.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneBuckler );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Broquel';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Broquéis são pequenos escudos redondos e, geralmente, metálicos, usados por os que desejam proteção básica no combate próximo sem uma perda de mobilidade.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneBuckler.gridOrder = m.data.cards.equipments.push( MundaneBuckler ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneBuckler.prototype = Object.create( m.Buckler.prototype, {
  // Construtor
  constructor: { value: MundaneBuckler }
} );
