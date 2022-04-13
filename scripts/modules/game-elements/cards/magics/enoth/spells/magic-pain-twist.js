// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicPainTwist = function ( config = {} ) {
  // Iniciação de propriedades
  MagicPainTwist.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicPainTwist.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicPainTwist );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-pain-twist';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Dor Encaminhada';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Em combates, é comum que alguns enothes ladeiem escravos e prisioneiros de guerra, para os quais transferem os ferimentos de combatentes na vanguarda. Ao menos quando tudo dá certo.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.BioticBeing;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R1';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 2;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 2;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Dono escolhe 2 alvos distintos, inclusivamente.\n\n' +
      'O primeiro alvo transfere seus marcadores de ensanguentado e o dano físico que até então sofreu no combate atual para o segundo, que é afastado caso tal dano exceda sua vida atual.\n\n' +
      'Ao ser usada, caso dono não seja o segundo alvo, o oponente pode gastar 1 ponto de destino contestável para que ele o seja.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicPainTwist.gridOrder = m.data.cards.magics.push( MagicPainTwist );
}

/// Propriedades do protótipo
MagicPainTwist.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicPainTwist }
} );
