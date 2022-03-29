// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementRingOfProtection = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementRingOfProtection.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-ring-of-protection`;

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
  ImplementRingOfProtection.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementRingOfProtection );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Anel da Proteção';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O capitão nunca era visto sem aquele anel. E, afinal, por que deveria? Após sobreviver a terceira tentativa de assassinato, começamos a acreditar que ele era de fato uma espécie de talismã protetor.';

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
      'Em combates, na primeira vez em que vinculante for alvo de um ato do oponente que permita que gastes 1 ponto de destino, este é usado automática e gratuitamente.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementRingOfProtection.gridOrder = m.data.cards.equipments.push( ImplementRingOfProtection ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementRingOfProtection.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementRingOfProtection }
} );
