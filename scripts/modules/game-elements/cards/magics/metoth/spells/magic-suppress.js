// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicSuppress = function ( config = {} ) {
  // Iniciação de propriedades
  MagicSuppress.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicSuppress.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicSuppress );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-suppress';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Suprimir';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'A magia do inimigo mais inócua é aquela que nunca é usada.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Being;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 20;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve estar ocupado com "canalizar", cuja magia mirada deve ter mana lhe atribuído.\n\n' +
      'Impede a ação de alvo e afasta – ou finda, caso gastes 1 ponto de destino contestável – a magia mirada por essa ação.\n\n' +
      'O custo de mana desta magia é igual à metade da potência prevista para a magia sendo canalizada por alvo.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicSuppress.gridOrder = m.data.cards.magics.push( MagicSuppress );
}

/// Propriedades do protótipo
MagicSuppress.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicSuppress }
} );
