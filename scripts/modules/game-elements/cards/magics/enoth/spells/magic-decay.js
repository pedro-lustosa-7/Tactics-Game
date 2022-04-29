// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicDecay = function ( config = {} ) {
  // Iniciação de propriedades
  MagicDecay.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicDecay.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicDecay );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-decay';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicRegeneration;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Deterioração';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Gloriosamente equipado, nosso campeão vencia todas suas batalhas, até a em que na plateia estava um vil canalizador. Naquela noite, seu corpo inteiro necrosou, e nos deixou com um moribundo agonizado.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.BioticBeing;

    /// Disponibilidade
    typeset.availability = 3;

    /// Polaridade
    typeset.polarity = 'negative';

    /// Duração
    typeset.duration = 'persistent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R2';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 4;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em pós-combates, alvo perde um percentual de sua vida base, igual a 55% menos 5% por ponto de seu vigor mais 10% por ponto da potência atual desta magia.\n\n' +
      'O percentual de vida a ser perdida é ajustado para 90% caso ultrapasse esse valor.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicDecay.gridOrder = m.data.cards.magics.push( MagicDecay );
}

/// Propriedades do protótipo
MagicDecay.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicDecay }
} );
