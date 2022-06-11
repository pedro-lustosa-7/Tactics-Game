// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheRuler = function ( config = {} ) {
  // Iniciação de propriedades
  MagicTheRuler.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicTheRuler.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Faoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheRuler );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-the-ruler';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'O Regente';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'É mais fácil ser reputado como líder ao, primeiro, portar-se como um.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Humanoid;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G1';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 8;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 8;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser uma criatura tua.\n\n' +
      'Enquanto alvo estiver ativo, teu comandante: não te derrota se inativo; em remobilizações, pode acionar "recuar". Enquanto teu comandante estiver inativo, alvo não pode acionar "recuar".\n\n' +
      'O custo de mana mínimo desta magia diminui em 2 por combate durante o que alvo esteve sempre ativo, até ser igual a 2.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicTheRuler.gridOrder = m.data.cards.magics.push( MagicTheRuler );
}

/// Propriedades do protótipo
MagicTheRuler.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheRuler }
} );
