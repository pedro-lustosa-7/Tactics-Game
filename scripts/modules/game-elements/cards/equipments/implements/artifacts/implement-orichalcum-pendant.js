// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementOrichalcumPendant = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementOrichalcumPendant.init( this );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementOrichalcumPendant.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementOrichalcumPendant );

    // Atribuição de propriedades iniciais

    /// Nome
    implement.name = 'orichalcum-pendant';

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
  ImplementOrichalcumPendant.gridOrder = m.data.cards.equipments.push( ImplementOrichalcumPendant ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementOrichalcumPendant.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementOrichalcumPendant }
} );
