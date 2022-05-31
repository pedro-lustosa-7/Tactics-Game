// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicCosmoenergy = function ( config = {} ) {
  // Iniciação de propriedades
  MagicCosmoenergy.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicCosmoenergy.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicCosmoenergy );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-cosmoenergy';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicBodyTakeover;

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Cosmoenergia';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Os que se alinham com as vibrações do universo são sempre saciados por sua energia.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.AstralBeing;

    /// Disponibilidade
    typeset.availability = 2;

    /// Polaridade
    typeset.polarity = 'positive';

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 1;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser dono, estar projetado e ter polaridade positiva em Voth.\n\n' +
      'Ao ser [usada/sustentada], alvo restaura 4 pontos de energia.\n\n' +
      'Esta magia é uma ação parcial. Em adição, ela é desusada ao prover uma energia total igual ao mana base de Voth de dono.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicCosmoenergy.gridOrder = m.data.cards.magics.push( MagicCosmoenergy );
}

/// Propriedades do protótipo
MagicCosmoenergy.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicCosmoenergy }
} );
