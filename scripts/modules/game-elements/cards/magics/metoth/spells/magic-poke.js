// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicPoke = function ( config = {} ) {
  // Iniciação de propriedades
  MagicPoke.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicPoke.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicPoke );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-poke';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Cutucar';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Embora normalmente isto seja apenas uma forma incômoda de chamar a atenção, uma cutucada mental costuma bastar para quebrar a concentração para canalizações.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Being;

    /// Raridade
    typeset.rarity = 'common';

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R5';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 1;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 1;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve estar ocupado com "canalizar" ou "sustentar".\n\n' +
      'Interrompe a ação de alvo.\n\n' +
      'Ao ser canalizada, o oponente pode usar 1 ponto de destino incontestável para negar o efeito desta magia em seu uso atual.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicPoke.gridOrder = m.data.cards.magics.push( MagicPoke );
}

/// Propriedades do protótipo
MagicPoke.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicPoke }
} );
