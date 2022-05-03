// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementShadowWand = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementShadowWand.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-shadow-wand`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  //// Efeitos

  ///// Descrição
  content.effects.description = content.effects.description.replace( '[max-energy]', size == 'large' ? 8 : size == 'medium' ? 6 : 4 );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementShadowWand.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementShadowWand );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Báculo do Umbral';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Este báculo, nomeado em alusão ao povo das sombras, é capaz de devorar espíritos. Ele também pode liberar o éter drenado, via o disparo de uma esfera explosiva.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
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
      'Em combates, habilita para dono ações plenas: "consumir", cujo efeito é como o da magia homônima, com a diferença de que mira alvos cuja energia máxima – vinculada a este apetrecho enquanto pontos de mana – seja [max-energy] e de que pontos de destino não são usáveis; "explosão de éter", que é um disparo de alcance R3 que mira uma casa e desfere contra seus ocupantes 1 ataque de até 10 pontos e 3 pontos de dano de éter, em que por ponto de ataque removes 1 ponto do mana vinculado a este apetrecho.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementShadowWand.gridOrder = m.data.cards.equipments.push( ImplementShadowWand ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementShadowWand.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementShadowWand }
} );
