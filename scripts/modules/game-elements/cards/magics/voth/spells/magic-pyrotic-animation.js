// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicPyroticAnimation = function ( config = {} ) {
  // Iniciação de propriedades
  MagicPyroticAnimation.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicPyroticAnimation.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicPyroticAnimation );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-pyrotic-animation';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Animação Pirótica';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O fogo é uma energia destrutiva desnorteada. Vothes, entretanto, podem conferir um pouco de sua vontade a ele, no intuito de que seja orientado quanto ao que destruir.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 1;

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
    currentManaCostToChannel.min = 10;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 10;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Dono deve ter ao menos 1 nível em Powth.\n\n' +
      'Em remobilizações, a teus canalizadores powthes com ao menos 2 níveis em Voth é habilitada a opção "salamandra dourada" na ação "convocar". Aos com também polaridade negativa em Voth, é em adição habilitada a opção "salamandra anilada". ' +
      'As opções dessa magia são desabilitadas a um enquanto ele tiver 1 salamandra ativa por 2 níveis em Voth.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicPyroticAnimation.gridOrder = m.data.cards.magics.push( MagicPyroticAnimation );
}

/// Propriedades do protótipo
MagicPyroticAnimation.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicPyroticAnimation }
} );
