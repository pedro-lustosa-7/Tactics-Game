// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementBootsOfSwiftness = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementBootsOfSwiftness.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-boots-of-swiftness`;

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
  ImplementBootsOfSwiftness.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementBootsOfSwiftness );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Botas Acelerantes';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = '?';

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
      'Em combates, habilita para vinculante ação parcial "mover". O efeito dessa ação é como o da homônima de remobilizações, com a diferença de que apenas podes posicionar vinculante em casas de tua grade adjacentes a em que ele estiver.\n\n' +
      'O efeito deste apetrecho é desabilitado enquanto vinculante estiver levitado ou em uma zona de engajamento.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementBootsOfSwiftness.gridOrder = m.data.cards.equipments.push( ImplementBootsOfSwiftness ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementBootsOfSwiftness.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementBootsOfSwiftness }
} );
