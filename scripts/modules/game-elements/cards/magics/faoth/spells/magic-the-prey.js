// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicThePrey = function ( config = {} ) {
  // Iniciação de propriedades
  MagicThePrey.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicThePrey.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Faoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicThePrey );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-the-prey';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicTheSeeker;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Being;

    /// Disponibilidade
    typeset.availability = 3;

    /// Polaridade
    typeset.polarity = 'negative';

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G2';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 9;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 9;
  }

  // Ordem inicial das variações desta carta na grade
  MagicThePrey.gridOrder = m.data.cards.magics.push( MagicThePrey );
}

/// Propriedades do protótipo
MagicThePrey.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicThePrey }
} );
