// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheSeeker = function ( config = {} ) {
  // Iniciação de propriedades
  MagicTheSeeker.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicTheSeeker.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Faoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheSeeker );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-the-seeker';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicThePrey;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'O Aspirante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Nossas aspirações nos movem, e o destino eventualmente favorece os que continuam em seu encalço.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Being;

    /// Disponibilidade
    typeset.availability = 3;

    /// Polaridade
    typeset.polarity = 'positive';

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G2';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 9;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 9;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em pré-combates, se alvo estiver ativo e sem um aspirado, ele escolhe 1 ente ativo adversário para o ser, até a inativação deste.\n\n' +
      'Quando aplicável, atos de alvo contra o aspirado ou contra seus vinculados usam automática e gratuitamente pontos de destino.\n\n' +
      'O custo de mana mínimo desta magia diminui em 3 por ponto de destino que o jogador de alvo gaste via ele, até ser igual a 3.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicTheSeeker.gridOrder = m.data.cards.magics.push( MagicTheSeeker );
}

/// Propriedades do protótipo
MagicTheSeeker.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheSeeker }
} );
