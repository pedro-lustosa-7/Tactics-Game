// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementVigilAmulet = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementVigilAmulet.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-vigil-amulet`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementVigilAmulet.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementVigilAmulet );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Amuleto da Presença';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'A morte dos com este amuleto não os deixará muito distantes dos vivos. Se comprometidos com seus deveres, ainda conseguirão os exercer.';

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
      'Reativa vinculante no pré-combate do turno seguinte ao em que ele for afastado, enquanto permanentemente projetado e ocupando uma casa vacante de tua grade, à tua escolha.\n\n' +
      'Este apetrecho não surte efeito caso no pré-combate em que ocorreria não haja nenhuma casa vacante em tua grade.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementVigilAmulet.gridOrder = m.data.cards.equipments.push( ImplementVigilAmulet ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementVigilAmulet.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementVigilAmulet }
} );
