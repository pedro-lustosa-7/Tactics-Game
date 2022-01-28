// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicHypogravity = function ( config = {} ) {
  // Iniciação de propriedades
  MagicHypogravity.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicHypogravity.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicHypogravity );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-hypogravity';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Hipogravidade';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Ao correr, percebi quão fácil era saltar; ao saltar, percebi quão fácil era voar. Logo parte da luta estava sendo travada acima do solo, sobre os menos afortunados em peso.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 5;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 10;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 10;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'No campo, tornam-se levitados todos os mortos-vivos e bestas, assim como os humanoides cuja contagem de peso atual for de até: 2, para os de tamanho pequeno; 1, para os de tamanho médio; 0, para os de tamanho grande.\n\n' +
      'Esta magia disputa com "Hipergravidade".';
  }

  // Ordem inicial das variações desta carta na grade
  MagicHypogravity.gridOrder = m.data.cards.magics.push( MagicHypogravity );
}

/// Propriedades do protótipo
MagicHypogravity.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicHypogravity }
} );
