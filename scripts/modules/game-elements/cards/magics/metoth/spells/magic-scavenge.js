// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicScavenge = function ( config = {} ) {
  // Iniciação de propriedades
  MagicScavenge.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicScavenge.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicScavenge );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-scavenge';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Reciclar';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Magias interrompidas imperfeitamente deixam resíduos mânicos, que podem ser absorvidos por os que souberem como os procurar.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Magic;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G2';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 2;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Ao início de custos de fluxo desta magia, deves escolher 1 magia afastada, que é findada ao fim do custo de fluxo requerente.\n\n' +
      'Ao ser usada e a cada sustentação, restaura 4 pontos do mana de Metoth de dono.\n\n' +
      'Esta magia é desusada tão logo o mana de Metoth atual de dono seja igual a seu mana base.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicScavenge.gridOrder = m.data.cards.magics.push( MagicScavenge );
}

/// Propriedades do protótipo
MagicScavenge.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicScavenge }
} );
