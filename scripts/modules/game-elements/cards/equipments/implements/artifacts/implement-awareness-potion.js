// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementAwarenessPotion = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementAwarenessPotion.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'awareness-potion';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementAwarenessPotion.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementAwarenessPotion );

    // Atribuição de propriedades iniciais

    /// Indica se apetrecho é consumível
    implement.isConsumable = true;

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Poção da Clareza';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Quando bebo esta poção, fico mais atento, e imediatamente sinto saber o melhor curso de ação a seguir ante a situação em que estiver.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'static';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'no-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Este apetrecho é um consumível.\n\n' +
      'No combate seguinte a seu uso: caso alvo seja uma criatura não adiantada no combate atual, ele se torna adiantado; do contrário, sua iniciativa se torna 10.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementAwarenessPotion.gridOrder = m.data.cards.equipments.push( ImplementAwarenessPotion ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementAwarenessPotion.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementAwarenessPotion }
} );
