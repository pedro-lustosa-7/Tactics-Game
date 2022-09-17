// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellTheFeast = function ( config = {} ) {
  // Iniciação de propriedades
  SpellTheFeast.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellTheFeast.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Faoth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellTheFeast );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-the-feast';

    /// Magia Oposta
    spell.oppositeSpell = m.SpellTheBeast;

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 2;

    /// Polaridade
    typeset.polarity = 'positive';

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 14;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 14;
  }

  // Ordem inicial das variações desta carta na grade
  SpellTheFeast.gridOrder = m.data.cards.spells.push( SpellTheFeast );
}

/// Propriedades do protótipo
SpellTheFeast.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: SpellTheFeast }
} );
