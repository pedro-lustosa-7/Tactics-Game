// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementAnvilOfSouls = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementAnvilOfSouls.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `anvil-of-souls`;

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementAnvilOfSouls.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementAnvilOfSouls );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Bigorna da Animação';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Usada comumente para fabricar golens, esta bigorna captura a alma de quem morre sobre si, e a transfere para o metal lá moldado.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'heavy';

    /// Categoria
    typeset.grade = 'relic';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição – Efeito implementado via métodos em 'Action.Summon'
    effects.description =
      'Em remobilizações: habilita para dono ação "convocar", quando aplicável; habilita a opção "golem" na ação "convocar" de dono.\n\n' +
      'Para que dono convoque um golem, deves findar uma tropa em tua grade do campo que não ele; a ficha de golem, então, é posicionada na casa antes ocupada pela tropa findada.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementAnvilOfSouls.gridOrder = m.data.cards.equipments.push( ImplementAnvilOfSouls ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementAnvilOfSouls.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementAnvilOfSouls }
} );
