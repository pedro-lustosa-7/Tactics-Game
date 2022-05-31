// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFireRing = function ( config = {} ) {
  // Iniciação de propriedades
  MagicFireRing.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicFireRing.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Powth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFireRing );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-fire-ring';

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = true;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Anel Ígneo';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Labaredas de fogo avultaram em torno de mim, e frearam os goblines. Recebi as chamas com hospitalidade, pois elas dissuadiram aquela corja de me atacar.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.PhysicalBeing;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'sustained';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R2';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 6;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para sustentação
    currentManaCost.toSustain = 1;

    /// Custo de mana máximo para uso da magia
    currentManaCost.maxUsage = 2;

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
      'Para alvo, se ele não estiver levitado desabilita as ações “engajar”, "interceptar" e "desengajar". Entre alvo e outros entes físicos, se ambos não estiverem levitados desabilita a ação “atacar”.\n\n' +
      'Afora ataques distantes, entes sem vontade ou com resistência contra fogo ainda podem cometer essas ações, após sofrerem, ao acionar a primeira, 1 ataque de 10 pontos e 2 pontos de dano de fogo. Ademais, se esse acionante for alvo, esta magia é desusada.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicFireRing.gridOrder = m.data.cards.magics.push( MagicFireRing );
}

/// Propriedades do protótipo
MagicFireRing.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicFireRing }
} );
