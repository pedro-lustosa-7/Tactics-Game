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
    content.epigraph = 'Esta bigorna captura a alma de quem morre sobre si, e a transfere para o metal lá moldado. Usado comumente para animar golens, esse metal, sob um formato granular, é inserido no centro de seus corpos.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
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

    /// Descrição
    effects.description =
      'Em remobilizações: habilita para vinculante ação "convocar", caso ainda não a esteja; adiciona à ação "convocar" de vinculante a opção "golem".\n\n' +
      'Para que vinculante convoque um golem, deves findar um humanoide em tua grade do campo que não ele; a ficha de golem, então, é posicionada na casa antes ocupada pelo ente findado.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementAnvilOfSouls.gridOrder = m.data.cards.equipments.push( ImplementAnvilOfSouls ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementAnvilOfSouls.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementAnvilOfSouls }
} );
