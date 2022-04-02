// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicBurn = function ( config = {} ) {
  // Iniciação de propriedades
  MagicBurn.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicBurn.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicBurn );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-burn';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Queimar';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Embora alguns canalizadores consigam usar o mana bruto como complemento direto do lapidado, esse é um processo que os desgastaria fatalmente se repetido com frequência.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Magic;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G2';

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 20;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser uma magia tua suspensa ou de dono, em desuso, com custo de mana e de uma senda de dono que não Metoth.\n\n' +
      'Inicia uma canalização de alvo em que dono pode atribuir para seu custo de canalização seu mana de Metoth, exclusiva ou inclusivamente e sob uma atribuição total de até seu mana base da senda de alvo. ' +
      'Se a canalização de alvo for concluída, esta magia é findada ao seu fim.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicBurn.gridOrder = m.data.cards.magics.push( MagicBurn );
}

/// Propriedades do protótipo
MagicBurn.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicBurn }
} );
