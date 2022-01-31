// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementMirrorOfMutuality = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementMirrorOfMutuality.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `mirror-of-mutuality`;

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementMirrorOfMutuality.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementMirrorOfMutuality );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Espelho da Sintonia';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Ao concentrar os pensamentos em um ente vivo enquanto se fita este espelho, após certo tempo ele passa a o mostrar. À medida que se observa a nova reflexão, um elo emocional se estabelece entre ambos.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'relic';

    /// Empunhadura
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em pré-combates, escolhes um ente de baralho ativo, a ser o alvo do efeito deste apetrecho durante o turno atual.\n\n' +
      'Marcadores de "alentado", "desalentado", "encorajado" e "enfurecido" aplicados a vinculante ou alvo são também aplicados ao outro. A inativação de um ou o desuso deste apetrecho não afeta os estados atuais do outro, e, em seu reuso, este apetrecho não surte mais efeito no turno atual.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementMirrorOfMutuality.gridOrder = m.data.cards.equipments.push( ImplementMirrorOfMutuality ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementMirrorOfMutuality.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementMirrorOfMutuality }
} );
