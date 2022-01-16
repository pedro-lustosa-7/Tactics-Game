// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementHowlingFlute = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementHowlingFlute.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-howling-flute`;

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
  ImplementHowlingFlute.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementHowlingFlute );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Flauta Uivante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = '?';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em pré-combates, vinculante convoca 1 lobo, que posicionas em uma zona de engajamento – nova ou não.\n\n' +
      'As fichas deste artefato seguem as mesmas regras daquelas de "Chamado Silvestre".';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementHowlingFlute.gridOrder = m.data.cards.equipments.push( ImplementHowlingFlute ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementHowlingFlute.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementHowlingFlute }
} );
