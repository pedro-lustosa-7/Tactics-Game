// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheVision = function ( config = {} ) {
  // Iniciação de propriedades
  MagicTheVision.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicTheVision.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Faoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheVision );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-the-vision';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';
  }

  // Ordem inicial das variações desta carta na grade
  MagicTheVision.gridOrder = m.data.cards.magics.push( MagicTheVision );
}

/// Propriedades do protótipo
MagicTheVision.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheVision }
} );
