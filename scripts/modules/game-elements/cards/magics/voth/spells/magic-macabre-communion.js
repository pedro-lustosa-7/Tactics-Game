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
  Object.oAssignByCopy( this, m.sumonable.call( this ) );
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
    content.epigraph = 'Quem controla a matéria e a mente tem pouca dificuldade em angariar o serviço dos mortos. Os que pavimentam campos de batalha costumam ser uma mão de obra barata e apreciada.';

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
      'Em pré-combates, por humanoide teu afastado, esta magia convoca 1 ficha de zumbi vezes metade do nível em Enoth de dono, que então distribuis em zonas de engajamento.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicMacabreCommunion.gridOrder = m.data.cards.magics.push( MagicMacabreCommunion );
}

/// Propriedades do protótipo
MagicMacabreCommunion.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicMacabreCommunion }
} );
