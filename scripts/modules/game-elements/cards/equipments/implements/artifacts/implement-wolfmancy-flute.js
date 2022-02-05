// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementWolfmancyFlute = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementWolfmancyFlute.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-wolfmancy-flute`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.Implement.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Atribuição da capacidade de convocar
  Object.oAssignByCopy( this, m.callable.call( this ) );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementWolfmancyFlute.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementWolfmancyFlute );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Flauta da Lupimancia';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Quando tocada sob certa melodia, esta flauta emite um som que, inaudível a humanoides, atrai a atenção de lobos nos arredores. Ao se aproximarem de seu emissor, a melodia lhes induz obediência.';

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
      'Em pré-combates, este apetrecho convoca 1 lobo, que posicionas em uma zona de engajamento – nova ou não.\n\n' +
      'As fichas deste apetrecho seguem as mesmas regras daquelas de "Chamado Silvestre".';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementWolfmancyFlute.gridOrder = m.data.cards.equipments.push( ImplementWolfmancyFlute ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementWolfmancyFlute.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementWolfmancyFlute }
} );
