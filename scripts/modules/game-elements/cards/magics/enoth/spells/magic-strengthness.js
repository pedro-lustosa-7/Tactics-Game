// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicStrengthness = function ( config = {} ) {
  // Iniciação de propriedades
  MagicStrengthness.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicStrengthness.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicStrengthness );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-strengthness';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicWeakness;

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Fortalecimento';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Com sua força ampliada, o golpe de seu gada produziu um impacto forte o suficiente para nocautear aquele cavaleiro, mesmo em sua armadura.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.BioticBeing;

    /// Disponibilidade
    typeset.availability = 3;

    /// Polaridade
    typeset.polarity = 'positive';

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 1;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para sustentação
    currentManaCost.toSustain = 1;

    /// Custo de mana máximo para uso da magia
    currentManaCost.maxUsage = 5;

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
      'Alvo não deve ter o máximo de marcadores de fortalecido, e esta magia é desusada tão logo isso ocorra.\n\n' +
      'Ao ser [usada/sustentada], alvo: se existente, perde 1 marcador de enfraquecido; do contrário, ganha 1 marcador de fortalecido.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicStrengthness.gridOrder = m.data.cards.magics.push( MagicStrengthness );
}

/// Propriedades do protótipo
MagicStrengthness.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicStrengthness }
} );
