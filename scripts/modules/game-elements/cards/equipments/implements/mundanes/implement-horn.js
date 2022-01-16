// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementHorn = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementHorn.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-horn`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  //// Efeitos

  ///// Descrição
  content.effects.description = content.effects.description.replace(
    '[segments-amount]', size == 'large' ? '3 segmentos' : size == 'medium' ? '2 segmentos' : '1 segmento'
  );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementHorn.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementHorn );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Berrante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Em batalhas, berrantes são usados para alertar tropas quanto ao cumprimento de certa ação ou evento.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'ordinary';

    /// Empunhadura
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em combates, habilita para vinculante ação parcial "preparar", em que humanoides a se tornarem preparados em até [segments-amount] após ao dessa ação o são no segmento dessa ação.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementHorn.gridOrder = m.data.cards.equipments.push( ImplementHorn ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementHorn.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementHorn }
} );
