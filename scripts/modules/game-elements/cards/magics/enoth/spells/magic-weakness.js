// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicWeakness = function ( config = {} ) {
  // Iniciação de propriedades
  MagicWeakness.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicWeakness.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicWeakness );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-weakness';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicStrengthness;

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Enfraquecimento';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Debilitado pelo canalizador, o guerreiro não conseguiu resistir ao veneno da flecha em seu peito, que o asfixiou em pouco tempo.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.BioticBeing;

    /// Disponibilidade
    typeset.availability = 3;

    /// Polaridade
    typeset.polarity = 'negative';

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
      'Alvo não deve ter o máximo de marcadores de enfraquecido, e esta magia é desusada tão logo isso ocorra.\n\n' +
      'Ao ser [usada/sustentada], alvo: se existente, perde 1 marcador de fortalecido; do contrário, ganha 1 marcador de enfraquecido.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicWeakness.gridOrder = m.data.cards.magics.push( MagicWeakness );
}

/// Propriedades do protótipo
MagicWeakness.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicWeakness }
} );
