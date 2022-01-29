// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheCastle = function ( config = {} ) {
  // Iniciação de propriedades
  MagicTheCastle.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicTheCastle.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Faoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheCastle );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-the-castle';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicTheDungeon;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'O Castelo';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Em minha fortaleza os justos encontram abrigo, e os vis, a muralha.';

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
    currentFlowCost.toChannel = 4;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 20;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 20;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'O oponente deve usar 1 ponto de destino como custo extra para acionar "engajar". Esse ponto é: se com apenas 1 alvo possível à ação, incontestável; do contrário, contestável, em que, caso contestes, escolhes o alvo da ação.\n\n' +
      'O custo de mana mínimo desta magia diminui em 2 por ações "engajar" e "desengajar" do oponente, até ser igual a 4.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicTheCastle.gridOrder = m.data.cards.magics.push( MagicTheCastle );
}

/// Propriedades do protótipo
MagicTheCastle.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheCastle }
} );
