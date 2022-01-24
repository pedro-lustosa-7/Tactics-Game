// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementBlazingStaff = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementBlazingStaff.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-blazing-staff`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  //// Efeitos

  ///// Descrição
  content.effects.description = content.effects.description.replace( '[fire-damage]', size == 'large' ? 4 : size == 'medium' ? 3 : 2 );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementBlazingStaff.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementBlazingStaff );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Cajado Chamejante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Este cajado armazena uma quantidade oscilante de energia, convertida em fogo ao ser ejetada por sua boca. Quando quase quente demais ao toque, sabe-se que ele chegou ao pico de energia liberável.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Peso
    typeset.weight = 'medium';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em combates, habilita para vinculante ação plena "raio de fogo", que é similar ao ataque "raio de mana", com estas diferenças: a cada combate, os pontos de ataque se iniciam em 1, mas aumentam em função dos segmentos já decorridos no combate atual, na razão de 1 ponto para 3 segmentos; o dano é de [fire-damage] pontos de fogo.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementBlazingStaff.gridOrder = m.data.cards.equipments.push( ImplementBlazingStaff ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementBlazingStaff.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementBlazingStaff }
} );
