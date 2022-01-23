// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementStrengthBracelets = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementStrengthBracelets.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-strength-bracelets`;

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
  ImplementStrengthBracelets.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementStrengthBracelets );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Braceletes da Força';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Estes braceletes não apenas aumentam a força de seu portador, mas também o deixam mais resistente a doenças e outras enfermidades físicas.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'static';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'no-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em pré-combates, vinculante ganha 3 marcadores de fortalecido.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementStrengthBracelets.gridOrder = m.data.cards.equipments.push( ImplementStrengthBracelets ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementStrengthBracelets.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementStrengthBracelets }
} );
