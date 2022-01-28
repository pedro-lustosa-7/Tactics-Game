// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicNatureCall = function ( config = {} ) {
  // Iniciação de propriedades
  MagicNatureCall.init( this );

  // Superconstrutor
  m.Voth.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Atribuição da capacidade de convocar
  Object.oAssignByCopy( this, m.callable.call( this ) );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicNatureCall.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicNatureCall );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-nature-call';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Chamado Silvestre';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O santuário fora encantado para ser reverenciado pela fauna de sua floresta. Os animais regularmente o visitavam, e lá enxergavam os demais como iguais, apenas agredindo quem ameaçasse a estrutura.';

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
    currentManaCostToChannel.min = 12;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 12;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em pré-combates, escolhes para uma zona de engajamento – nova ou não – 1 dentre 3 convocações: 1 urso; 3 lobos; 1 enxame.\n\n' +
      'As fichas desta magia são: em combates, incontroláveis, sob que, nesta preferência, miram entes do oponente com "atacar", ou com "engajar", ou aguardam; em remobilizações, controláveis, mas o alvo de suas ações "posicionar" deve ser uma zona de engajamento, nova ou não.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicNatureCall.gridOrder = m.data.cards.magics.push( MagicNatureCall );
}

/// Propriedades do protótipo
MagicNatureCall.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicNatureCall }
} );
