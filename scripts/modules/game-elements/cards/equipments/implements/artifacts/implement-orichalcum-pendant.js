// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementOrichalcumPendant = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementOrichalcumPendant.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `orichalcum-pendant`;

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementOrichalcumPendant.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementOrichalcumPendant );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Pingente de Oricalco';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O oricalco, metal hoje precioso, outrora foi empregado extensivamente. Suas propriedades antimágicas conferiam a cidades um grau de estabilidade e segurança raramente alcançável nos dias atuais.';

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
      'Em combates, nega automática e gratuitamente o efeito da primeira magia de [Enoth/Voth] do oponente cujo alvo direto seja vinculante.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementOrichalcumPendant.gridOrder = m.data.cards.equipments.push( ImplementOrichalcumPendant ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementOrichalcumPendant.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementOrichalcumPendant }
} );
