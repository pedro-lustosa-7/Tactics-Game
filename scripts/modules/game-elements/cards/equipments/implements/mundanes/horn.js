// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Horn = function ( config ) {
  // Iniciação de propriedades
  Horn.init( this );

  // Identificadores
  var size = config?.size ?? 'medium',
      [ content, typeset ] = [ this.content, this.content.typeset ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-horn`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Horn, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Implement.init( implement );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( implement instanceof Horn );

      // Atribuição de propriedades de 'content'
      let content = implement.content;

      /// Título
      content.title = 'Berrante';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Em batalhas, berrantes são usados para alertar tropas quanto ao cumprimento de certa ação ou evento.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Humanoid;

      /// Uso
      typeset.usage = 'dynamic';

      /// Peso
      typeset.weight = 'light';

      /// Categoria
      typeset.grade = 'normal';

      /// Empunhadura
      typeset.wielding = 'one-handed';

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Prepara humanoides que de outro modo seriam preparados dentro dos 2 segmentos sucedentes ao do uso deste apetrecho.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 2,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
Horn.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: Horn }
} );
