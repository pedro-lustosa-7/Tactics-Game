// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheGate = function ( config = {} ) {
  // Iniciação de propriedades
  MagicTheGate.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicTheGate.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Faoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheGate );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-the-gate';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'O Portão';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Ninguém passa pelos portões da vida sem a aprovação do destino.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 5;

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
      'Em combates e remobilizações, o oponente deve usar 1 ponto de destino como custo extra para acionar "mobilizar". Esse ponto é: sendo a ação viável a apenas 1 ente, incontestável; do contrário, contestável, em que, caso contestes, escolhes seu acionante.\n\n' +
      'O custo de mana mínimo desta magia diminui em 2 por ações "mobilizar" e "recuar" do oponente em combates e remobilizações, até ser igual a 4.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicTheGate.gridOrder = m.data.cards.magics.push( MagicTheGate );
}

/// Propriedades do protótipo
MagicTheGate.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheGate }
} );
