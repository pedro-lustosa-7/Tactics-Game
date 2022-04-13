// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicRuination = function ( config = {} ) {
  // Iniciação de propriedades
  MagicRuination.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicRuination.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicRuination );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-ruination';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicRestoration;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Arruinamento';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Ao modificar a estrutura molecular de objetos – deixando-os, por exemplo, mais quebradiços ou maleáveis –, enothes conseguem facilmente os arruinar.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Equipment;

    /// Disponibilidade
    typeset.availability = 3;

    /// Polaridade
    typeset.polarity = 'negative';

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 6;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser um equipamento mundano.\n\n' +
      'Afasta alvo.\n\n' +
      'O custo de mana desta magia é igual à equipagem de alvo – enquanto convertida em 1 para apetrecho, 2 para arma e 3 para traje – somada a seu tamanho – enquanto convertido em 0 para nulo, 1 para pequeno, 2 para médio e 3 para grande.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicRuination.gridOrder = m.data.cards.magics.push( MagicRuination );
}

/// Propriedades do protótipo
MagicRuination.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicRuination }
} );
