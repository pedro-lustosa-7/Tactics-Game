// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicMacabreCommunion = function ( config = {} ) {
  // Iniciação de propriedades
  MagicMacabreCommunion.init( this );

  // Superconstrutor
  m.Voth.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Atribuição da capacidade de convocar
  Object.oAssignByCopy( this, m.callable.call( this ) );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicMacabreCommunion.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicMacabreCommunion );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-macabre-communion';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Comunhão Macabra';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Quem controla a matéria e a mente tem pouca dificuldade em expressar seus pensamentos aos mortos. Quando estes pavimentam campos de batalha, tal habilidade costuma ser apreciada.';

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
      'Dono deve ter ao menos 1 nível em Enoth.\n\n' +
      'Em pré-combates, por ente de baralho teu afastado, esta magia convoca 1 ficha de zumbi vezes metade do nível em Enoth de dono. Então, distribuis essas fichas em zonas de engajamento – novas ou não.\n\n' +
      'Esta magia apenas convoca zumbis enquanto controlares menos do que 50.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicMacabreCommunion.gridOrder = m.data.cards.magics.push( MagicMacabreCommunion );
}

/// Propriedades do protótipo
MagicMacabreCommunion.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicMacabreCommunion }
} );
