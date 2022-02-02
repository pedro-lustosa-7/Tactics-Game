// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementBellOfRestfulness = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementBellOfRestfulness.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `bell-of-restfulness`;

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementBellOfRestfulness.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementBellOfRestfulness );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Sino do Repouso';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O Sino do Repouso emite um tinido grave, que, aderindo-se à mente por horas, provoca aos que o escutam um irresistível cansaço psicológico, em que nada é mais desejado do que um cochilo.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'relic';

    /// Empunhadura
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'A partir do bloco 1 de combates de turnos de mesma paridade que a tua, habilita para vinculante ação parcial "encerrar", que interrompe entes ocupados e desabilita quaisquer ações durante o resto do combate atual, de modo a ininterruptamente avançar o fluxo até o pós-combate de seu turno.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementBellOfRestfulness.gridOrder = m.data.cards.equipments.push( ImplementBellOfRestfulness ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementBellOfRestfulness.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementBellOfRestfulness }
} );
