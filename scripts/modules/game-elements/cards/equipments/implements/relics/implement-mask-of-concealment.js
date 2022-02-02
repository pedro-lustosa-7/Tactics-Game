// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementMaskOfConcealment = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementMaskOfConcealment.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `mask-of-concealment`;

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementMaskOfConcealment.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementMaskOfConcealment );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Máscara da Ocultação';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Enquanto quem a usar estiver inerte, em poucos segundos esta máscara o tornará invisível perante a visão dos outros.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'static';

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'relic';

    /// Empunhadura
    typeset.wielding = 'no-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Vinculante deve ser uma criatura.\n\n' +
      'Em combates, vinculante não pode ser o alvo direto de [ataques/magias] enquanto não estiver ocupado.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementMaskOfConcealment.gridOrder = m.data.cards.equipments.push( ImplementMaskOfConcealment ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementMaskOfConcealment.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementMaskOfConcealment }
} );
