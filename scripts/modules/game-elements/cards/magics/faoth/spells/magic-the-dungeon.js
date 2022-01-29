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

    /// Título
    content.title = 'A Masmorra';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Todo guerreiro é um prisioneiro, a transitar por celas enquanto cumpre a pena da guerra.';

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

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em combates e remobilizações, o oponente deve usar 1 ponto de destino como custo extra para acionar "posicionar". Esse ponto é: se com apenas 1 alvo possível à ação, incontestável; do contrário, contestável, em que, caso contestes, escolhes o alvo da ação.\n\n' +
      'O custo de mana mínimo desta magia diminui em 2 por ações "posicionar" do oponente em combates e remobilizações, até ser igual a 4.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicTheDungeon.gridOrder = m.data.cards.magics.push( MagicTheDungeon );
}

/// Propriedades do protótipo
MagicTheDungeon.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheDungeon }
} );
