// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFireball = function ( config = {} ) {
  // Iniciação de propriedades
  MagicFireball.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicFireball.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Powth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFireball );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-fireball';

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
    currentStats.range = 'R3';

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
  MagicFireball.gridOrder = m.data.cards.magics.push( MagicFireball );
}

/// Propriedades do protótipo
MagicFireball.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicFireball }
} );
