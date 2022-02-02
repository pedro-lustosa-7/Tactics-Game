// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementBootsOfLevitation = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementBootsOfLevitation.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-boots-of-levitation`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  //// Efeitos

  ///// Descrição
  content.effects.description = content.effects.description.replace( '[weight-score]', size == 'large' ? 0 : size == 'medium' ? 1 : 2 );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementBootsOfLevitation.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementBootsOfLevitation );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Botas da Levitação';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Ao calçar as botas, meus pés escaparam do solo. Volitei até o centro da batalha, e de cima minhas flechas abateram os inimigos sem que eles nada pudessem fazer a respeito.';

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
      'Vinculante se torna levitado.\n\n' +
      'Este apetrecho não surte efeito enquanto a contagem de peso de vinculante estiver acima de [weight-score].';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementBootsOfLevitation.gridOrder = m.data.cards.equipments.push( ImplementBootsOfLevitation ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementBootsOfLevitation.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementBootsOfLevitation }
} );
