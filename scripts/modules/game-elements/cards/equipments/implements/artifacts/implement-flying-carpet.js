// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementFlyingCarpet = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementFlyingCarpet.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-flying-carpet`;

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
  ImplementFlyingCarpet.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementFlyingCarpet );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Tapete Voador';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Mais velozes do que qualquer animal terrestre, tapetes voadores são eficientes meios de locomoção. Contudo, não suportam muito peso, e para se estabilizarem precisam ser controlados com duas mãos.';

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
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Vinculante se torna levitado.\n\n' +
      'Em combates, habilita a vinculante ação parcial "posicionar", cujo efeito é como o da homônima de remobilizações, com a diferença de que podes colocar alvo em zonas de engajamento existentes.\n\n' +
      'Este apetrecho não surte efeito enquanto a contagem de peso de vinculante estiver acima de 3.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementFlyingCarpet.gridOrder = m.data.cards.equipments.push( ImplementFlyingCarpet ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementFlyingCarpet.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementFlyingCarpet }
} );
