// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementResolveDiadem = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementResolveDiadem.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-resolve-diadem`;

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
  ImplementResolveDiadem.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementResolveDiadem );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Diadema do Aferro';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Este diadema apura a mente de quem o usa. Mesmo que antes imperassem relutância ou languidez, estas perdem lugar para a mais intensa das prestezas.';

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
      'Em pré-combates, vinculante ganha 3 marcadores de alentado.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementResolveDiadem.gridOrder = m.data.cards.equipments.push( ImplementResolveDiadem ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementResolveDiadem.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementResolveDiadem }
} );
