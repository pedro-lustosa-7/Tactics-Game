// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementMirrorOfMutuality = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementMirrorOfMutuality.init( this );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementMirrorOfMutuality.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementMirrorOfMutuality );

    // Atribuição de propriedades iniciais

    /// Nome
    implement.name = 'mirror-of-mutuality';

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'relic';

    /// Empunhadura
    typeset.wielding = 'one-handed';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementMirrorOfMutuality.gridOrder = m.data.cards.equipments.push( ImplementMirrorOfMutuality ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementMirrorOfMutuality.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementMirrorOfMutuality }
} );
