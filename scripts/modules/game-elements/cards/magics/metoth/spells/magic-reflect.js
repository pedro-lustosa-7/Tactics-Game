// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicReflect = function ( config = {} ) {
  // Iniciação de propriedades
  MagicReflect.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicReflect.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicReflect );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-reflect';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Refletir';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Polos de magias são como faces de moedas: ambos podem ser vistos se alternada a perspectiva.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Being;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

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
      'Alvo deve estar ocupado com "canalizar", cuja magia mirada deve ser polar e de uma senda de dono.\n\n' +
      'Dono inicia a canalização da magia oposta à sendo canalizada por alvo, via seu mana de Metoth e sob um custo de canalização igual à potência prevista para a magia de alvo.\n\n' +
      'Concluída a canalização de dono, esta magia é findada.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicReflect.gridOrder = m.data.cards.magics.push( MagicReflect );
}

/// Propriedades do protótipo
MagicReflect.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicReflect }
} );
