// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneGambeson = function ( config ) {
  // Iniciação de propriedades
  MundaneGambeson.init( this );

  // Identificadores
  var size = config?.size ?? 'medium',
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-gambeson`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.Gambeson.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneGambeson, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.Gambeson.init( garment );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof MundaneGambeson );

      // Atribuição de propriedades de 'content'
      let content = garment.content;

      /// Título
      content.title = 'Jaquetão';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Jaquetões são vestimentas estofadas com muitas camadas de linho, lã e afins. Isso os torna particularmente bons em mitigar a força de impactos concussivos.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Categoria
      typeset.grade = 'normal';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 2,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MundaneGambeson.prototype = Object.create( m.Gambeson.prototype, {
  // Construtor
  constructor: { value: MundaneGambeson }
} );
