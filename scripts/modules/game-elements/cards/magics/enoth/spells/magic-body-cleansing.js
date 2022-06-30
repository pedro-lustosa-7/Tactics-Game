// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicBodyCleansing = function ( config = {} ) {
  // Iniciação de propriedades
  MagicBodyCleansing.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicBodyCleansing.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicBodyCleansing );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-body-cleansing';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicHeartstop;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.BioticBeing;

    /// Disponibilidade
    typeset.availability = 3;

    /// Polaridade
    typeset.polarity = 'positive';

    /// Duração
    typeset.duration = 'persistent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R1';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 1;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 4;
  }

  // Ordem inicial das variações desta carta na grade
  MagicBodyCleansing.gridOrder = m.data.cards.magics.push( MagicBodyCleansing );
}

/// Propriedades do protótipo
MagicBodyCleansing.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicBodyCleansing }
} );
