// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementNimblenessPotion = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementNimblenessPotion.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'nimbleness-potion';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementNimblenessPotion.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementNimblenessPotion );

    // Atribuição de propriedades iniciais

    /// Indica se apetrecho é consumível
    implement.isConsumable = true;

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Poção da Ligeireza';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Os que tomam esta poção tornam-se irrequietos, e não se cansam ante um ritmo motor frenético. Porém, apenas os com ótimo vigor conseguem resistir à exaustão corporal que marca o fim de seu efeito.';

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
      'No combate seguinte a seu uso, a agilidade de alvo tem 5 pontos de recuperação, aplicáveis tanto para manobras quanto para os demais casos de uso.\n\n' +
      'No pós-combate seguinte a seu uso, se o vigor de alvo for inferior a 8 ele é afastado caso não gastes 1 ponto de destino contestável.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementNimblenessPotion.gridOrder = m.data.cards.equipments.push( ImplementNimblenessPotion ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementNimblenessPotion.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementNimblenessPotion }
} );
