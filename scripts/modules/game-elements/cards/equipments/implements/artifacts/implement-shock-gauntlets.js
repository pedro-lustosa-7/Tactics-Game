// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementShockGauntlets = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementShockGauntlets.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-shock-gauntlets`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  //// Efeitos

  ///// Descrição
  content.effects.description =
    content.effects.description.replace( '[damage-amount]', size == 'large' ? '3 pontos' : size == 'medium' ? '2 pontos' : '1 ponto' );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementShockGauntlets.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementShockGauntlets );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Manoplas de Choque';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Algumas manoplas são magicamente carregadas, de modo a lançarem uma descarga elétrica ante fortes colisões. O choque que geram, raramente letal, é, sobretudo, um meio para atordoar seu receptor.';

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
      'Ataques "desarmado" de vinculante ganham um dano colateral de [damage-amount] de choque por ponto de ataque.\n\n' +
      'O dano colateral deste apetrecho também é aplicado contra vinculante.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementShockGauntlets.gridOrder = m.data.cards.equipments.push( ImplementShockGauntlets ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementShockGauntlets.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementShockGauntlets }
} );
