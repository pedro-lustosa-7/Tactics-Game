// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicThunderStrike = function ( config = {} ) {
  // Iniciação de propriedades
  MagicThunderStrike.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicThunderStrike.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Powth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicThunderStrike );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-thunder-strike';

    /// Indica se magia é disparada
    magic.isShot = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.CardSlot;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R4';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 4;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 5;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 5;
  }

  // Ordem inicial das variações desta carta na grade
  MagicThunderStrike.gridOrder = m.data.cards.magics.push( MagicThunderStrike );
}

/// Propriedades do protótipo
MagicThunderStrike.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicThunderStrike }
} );
