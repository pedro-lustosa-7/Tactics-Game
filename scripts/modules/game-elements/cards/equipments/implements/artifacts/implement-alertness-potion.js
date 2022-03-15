// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementAlertnessPotion = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementAlertnessPotion.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'alertness-potion';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementAlertnessPotion.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementAlertnessPotion );

    // Atribuição de propriedades iniciais

    /// Indica se apetrecho é consumível
    implement.isConsumable = true;

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Poção do Alerta';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Usada em situações de risco, quem toma esta poção torna-se capaz de vislumbrar, pouco antes que aconteça, um futuro onde sua vida chega ao fim, mas contra o qual geralmente há tempo para se precaver.';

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
      'No combate seguinte a seu uso, tão logo o oponente remova alvo pela primeira vez, retrocede 5 segmentos, ou, na falta dessa quantidade, até o início do combate.\n\n' +
      'Na nova resolução dos segmentos retrocedidos, são: suprimidos outros efeitos deste apetrecho; desabilitados usos de "A Visão".';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementAlertnessPotion.gridOrder = m.data.cards.equipments.push( ImplementAlertnessPotion ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementAlertnessPotion.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementAlertnessPotion }
} );
