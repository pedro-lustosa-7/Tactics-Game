// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneFlangedMace = function ( config ) {
  // Iniciação de propriedades
  MundaneFlangedMace.init( this );

  // Identificadores
  var { size = 'medium', grade = 'normal' } = config ?? {},
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-flanged-mace`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.FlangedMace.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MundaneFlangedMace.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.FlangedMace.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneFlangedMace );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Maça Flangeada';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Maças flangeadas contrapõem, sobretudo, armaduras pesadas, pois suas flanges minimizam o risco de colisões contra elas serem defletidas.';
  }

  // Ordem inicial das variações desta carta na grade
  MundaneFlangedMace.gridOrder = m.data.cards.equipments.push( MundaneFlangedMace ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
MundaneFlangedMace.prototype = Object.create( m.FlangedMace.prototype, {
  // Construtor
  constructor: { value: MundaneFlangedMace }
} );
