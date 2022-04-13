// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementPavise = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementPavise.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-pavise`;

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
  ImplementPavise.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementPavise );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Pavês';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'O pavês é um escudo retangular que, comumente de tamanho similar ao de seu carregador, é firmado ao terreno em frente a este para lhe fornecer cobertura contra projéteis.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'static';

    /// Peso
    typeset.weight = 'heavy';

    /// Categoria
    typeset.grade = 'ordinary';

    /// Empunhadura
    typeset.wielding = 'no-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Impede que dono seja alvo de manobras ofensivas distantes.\n\n' +
      'Este apetrecho não surte efeito enquanto dono estiver levitado, ou em uma zona de engajamento, ou ocupado com a ação "atacar" ou com um ato que quando concluído resulte em um disparo mágico.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementPavise.gridOrder = m.data.cards.equipments.push( ImplementPavise ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementPavise.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementPavise }
} );
