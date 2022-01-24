// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementScepterOfCommand = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementScepterOfCommand.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-scepter-of-command`;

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
  ImplementScepterOfCommand.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementScepterOfCommand );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Cetro da Autarquia';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Supremo soberano, de o que estiver na terra a no céu, de o que estiver no físico a no astral, que este cetro assegure que nada fuja de teu comando.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Quando aplicável, impede que fichas sejam removidas após inativação de seu convocante ou da magia de que são oriundas.\n\n' +
      'Ao ser desusado, fichas a que o efeito deste apetrecho foi aplicado são imediatamente removidas, à exceção de fichas dependentes cujo convocante esteja novamente ativo.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementScepterOfCommand.gridOrder = m.data.cards.equipments.push( ImplementScepterOfCommand ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementScepterOfCommand.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementScepterOfCommand }
} );
