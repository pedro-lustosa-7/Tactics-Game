// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementEctoplasmUrn = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementEctoplasmUrn.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-ectoplasm-urn`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  //// Efeitos

  ///// Descrição
  content.effects.description = content.effects.description.replace( '[mana-limit]', size == 'large' ? 15 : size == 'medium' ? 10 : 5 );

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementEctoplasmUrn.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementEctoplasmUrn );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Urna de Ectoplasma';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O acólito passara o dia com a urna, coletando resquícios de mana cidade adentro. À noite, retornou-a para o templo, e ao ser aberta seu ectoplasma saciou os espíritos que lá buscavam cuidados.';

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
      'Em remobilizações: habilita para vinculante ação "absorver", quando aplicável; ação "absorver" de vinculante transfere o mana para este apetrecho, sob o limite total de [mana-limit] pontos.\n\n' +
      'Em combates, habilita para vinculante ação parcial "energizar", em que removes deste apetrecho até todo o mana lhe transferido e escolhes um [espírito/demônio] teu para ganhar a quantidade removida, enquanto convertida em pontos de energia.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementEctoplasmUrn.gridOrder = m.data.cards.equipments.push( ImplementEctoplasmUrn ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementEctoplasmUrn.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementEctoplasmUrn }
} );
