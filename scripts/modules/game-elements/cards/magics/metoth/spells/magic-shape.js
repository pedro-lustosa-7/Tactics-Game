// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicShape = function ( config = {} ) {
  // Iniciação de propriedades
  MagicShape.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicShape.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicShape );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-shape';

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Esculpir';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O mana empregado por outras sendas não é mais que uma derivação do usado por metothes, que está em seu estado bruto.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Being;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 1;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 1;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para sustentação
    currentManaCost.toSustain = 1;

    /// Custo de mana máximo para uso da magia
    currentManaCost.maxUsage = 8;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentManaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 1;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser dono.\n\n' +
      'Dono escolhe uma de suas sendas que não Metoth, e restaura 1 ponto de mana da senda escolhida por ponto de mana que gastar com esta magia.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicShape.gridOrder = m.data.cards.magics.push( MagicShape );
}

/// Propriedades do protótipo
MagicShape.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicShape }
} );
