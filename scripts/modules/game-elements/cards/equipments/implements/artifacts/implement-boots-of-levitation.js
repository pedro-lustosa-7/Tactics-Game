// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementBootsOfLevitation = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementBootsOfLevitation.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-boots-of-levitation`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementBootsOfLevitation.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementBootsOfLevitation );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'static';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'non-handed';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementBootsOfLevitation.gridOrder = m.data.cards.equipments.push( ImplementBootsOfLevitation ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementBootsOfLevitation.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementBootsOfLevitation }
} );
