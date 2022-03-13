// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicChargedAura = function ( config = {} ) {
  // Iniciação de propriedades
  MagicChargedAura.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicChargedAura.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Powth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicChargedAura );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-charged-aura';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Aura Eletrificante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Os companheiros do feiticeiro sabiam que não era uma boa ideia se aproximar demais dele enquanto combatia na vanguarda. Os inimigos que ele matou também descobriram isso, de uma forma mais chocante.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.PhysicalBeing;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'persistent';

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
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 4;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em paradas de combate próximo com alvo lançadas por armas de alcance superior a M3, seu outro participante sofre 1 ponto de dano de choque por ponto de ataque da parada, após a atribuição destes.\n\n' +
      'Caso o dano desta magia atordoe seu alvo, a parada de combate é encerrada e: se esse alvo tiver a iniciado, o ataque é impedido; do contrário, todos seus pontos de ataque são infligidos.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicChargedAura.gridOrder = m.data.cards.magics.push( MagicChargedAura );
}

/// Propriedades do protótipo
MagicChargedAura.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicChargedAura }
} );
