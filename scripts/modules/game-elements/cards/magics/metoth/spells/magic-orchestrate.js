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

    /// Título
    content.title = 'Orquestrar';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Embora sentir, expelir e absorver o mana sejam habilidades elementares de metothes, eles costumam levar anos até que consigam o usar em seu estado livre.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Magic;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G2';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser uma magia tua suspensa ou de dono, em desuso, com custo de mana e de Metoth. Em adição, a casa de dono deve conter mana.\n\n' +
      'Inicia uma canalização de alvo em que dono pode atribuir para seu custo de canalização o mana da casa em que estiver, exclusiva ou inclusivamente e sob uma atribuição total de até seu mana base de Metoth.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicOrchestrate.gridOrder = m.data.cards.magics.push( MagicOrchestrate );
}

/// Propriedades do protótipo
MagicOrchestrate.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicOrchestrate }
} );
