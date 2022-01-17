// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementHastePotion = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementHastePotion.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'haste-potion';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementHastePotion.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementHastePotion );

    // Atribuição de propriedades iniciais

    /// Indica se apetrecho é consumível
    implement.isConsumable = true;

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Poção do Ímpeto';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = '?';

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
      'Este apetrecho é consumido.\n\n' +
      'No combate seguinte a seu uso, o bloco de preparo de alvo se torna o 3, caso ainda não o seja.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementHastePotion.gridOrder = m.data.cards.equipments.push( ImplementHastePotion ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementHastePotion.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementHastePotion }
} );
