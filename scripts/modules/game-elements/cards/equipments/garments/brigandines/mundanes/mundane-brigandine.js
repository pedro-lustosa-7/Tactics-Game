// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneBrigandine = function ( config ) {
  // Iniciação de propriedades
  MundaneBrigandine.init( this );

  // Identificadores
  var size = config?.size ?? 'medium',
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-brigandine`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.Brigandine.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneBrigandine, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.Brigandine.init( garment );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof MundaneBrigandine );

      // Atribuição de propriedades de 'content'
      let content = garment.content;

      /// Título
      content.title = 'Brigantina';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Brigantinas são vestimentas têxteis com placas de metal internas. Usadas, sobretudo, para proteção contra cortes e perfurações, sua maior desvantagem é a cobertura, relativamente pequena.';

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
MundaneBrigandine.prototype = Object.create( m.Brigandine.prototype, {
  // Construtor
  constructor: { value: MundaneBrigandine }
} );
