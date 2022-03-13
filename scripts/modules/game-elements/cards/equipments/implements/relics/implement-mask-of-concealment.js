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
    content.epigraph = 'Após certo tempo imóvel, quem estiver com esta máscara deixará de ser detectável por sentidos físicos: ao olharem para seu portador, será visto apenas o que estiver além de si.';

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
      'Em combates e após 5 segmentos sem estar ocupado, enquanto continuar inocupado vinculante não pode ser o alvo direto de atos de entes físicos.\n\n' +
      'O efeito deste apetrecho é relevado tanto antes quanto depois de vinculante se ocupar.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementMaskOfConcealment.gridOrder = m.data.cards.equipments.push( ImplementMaskOfConcealment ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementMaskOfConcealment.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementMaskOfConcealment }
} );
