// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementFrenzyFragrance = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementFrenzyFragrance.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'frenzy-fragrance';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementFrenzyFragrance.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementFrenzyFragrance );

    // Atribuição de propriedades iniciais

    /// Indica se apetrecho é consumível
    implement.isConsumable = true;

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Perfume Frenesiante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O soldado que se aproximou exalava um aroma como o de framboesa, mas que, de algum modo, ferveu meu sangue, e anuviou minha mente. Sob um estado bestial, logo tudo que pensava era em trucidá-lo.';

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
      'No combate seguinte a seu uso, enquanto ocuparem a mesma casa de alvo e estiverem com vontade abaixo de 8, entes bióticos: ganham 3 marcadores de enfurecido; se do oponente, tornam-se incontroláveis, de modo a, assim que possível, sempre acionarem "atacar" contra alvo. Por ente de baralho seu afetado, oponente pode usar 1 ponto de destino contestável para negar esse efeito.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementFrenzyFragrance.gridOrder = m.data.cards.equipments.push( ImplementFrenzyFragrance ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementFrenzyFragrance.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementFrenzyFragrance }
} );
