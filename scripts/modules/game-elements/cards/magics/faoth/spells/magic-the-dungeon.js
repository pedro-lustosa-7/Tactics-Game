// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheDungeon = function ( config = {} ) {
  // Iniciação de propriedades
  MagicTheDungeon.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicTheDungeon.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Faoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheDungeon );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-the-dungeon';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicTheCastle;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 2;

    /// Polaridade
    typeset.polarity = 'negative';

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 4;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 20;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 20;
  }

  // Ordem inicial das variações desta carta na grade
  MagicTheDungeon.gridOrder = m.data.cards.magics.push( MagicTheDungeon );
}

/// Propriedades do protótipo
MagicTheDungeon.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheDungeon }
} );
