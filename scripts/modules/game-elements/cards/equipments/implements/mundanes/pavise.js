// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Pavise = function ( config ) {
  // Iniciação de propriedades
  Pavise.init( this );

  // Identificadores
  var size = config?.size ?? 'medium',
      [ content, typeset ] = [ this.content, this.content.typeset ];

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
Object.defineProperties( Pavise, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Implement.init( implement );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( implement instanceof Pavise );

      // Atribuição de propriedades de 'content'
      let content = implement.content;

      /// Título
      content.title = 'Pavês';

      /// Imagem
      content.image = 'card-front-circle';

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
      typeset.grade = 'normal';

      /// Empunhadura
      typeset.wielding = 'no-handed';

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Enquanto seu vinculante estiver em tua grade e inocupado, impede que ele seja alvo de ataques distantes.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 2,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
Pavise.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: Pavise }
} );
