// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicOrchestrate = function ( config = {} ) {
  // Iniciação de propriedades
  MagicOrchestrate.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicOrchestrate.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicOrchestrate );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-orchestrate';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Magic;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G2';
  }

  // Ordem inicial das variações desta carta na grade
  MagicOrchestrate.gridOrder = m.data.cards.magics.push( MagicOrchestrate );
}

/// Propriedades do protótipo
MagicOrchestrate.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicOrchestrate }
} );
