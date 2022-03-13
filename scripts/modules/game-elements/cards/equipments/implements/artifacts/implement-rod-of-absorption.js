// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementRodOfAbsorption = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementRodOfAbsorption.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-rod-of-absorption`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  //// Efeitos

  ///// Descrição
  content.effects.description = content.effects.description.replace( '[mana-limit]', size == 'large' ? 15 : size == 'medium' ? 10 : 5 );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementRodOfAbsorption.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementRodOfAbsorption );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Bastão de Absorção';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Caminhei com o bastão pela campina, até o sentir vibrar levemente em minha mão. Ergui-o e sua gema, que começou a brilhar, indicou-me o início da absorção do mana que detectara.';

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
      'Em remobilizações: habilita para vinculante ação "absorver", quando aplicável; ação "absorver" de vinculante transfere o mana para este apetrecho, sob o limite total de [mana-limit] pontos.\n\n' +
      'Em combates, habilita para vinculante ações plenas "raio de mana" – cujo efeito é como o do ataque homônimo – e "rasgar" – cujo efeito é como o da magia homônima –, em que o mana usável por esses atos é o neste apetrecho.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementRodOfAbsorption.gridOrder = m.data.cards.equipments.push( ImplementRodOfAbsorption ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementRodOfAbsorption.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementRodOfAbsorption }
} );
