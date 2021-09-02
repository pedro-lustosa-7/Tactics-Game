// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneFlail = function ( config ) {
  // Iniciação de propriedades
  MundaneFlail.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-flail`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Posição
  typeset.status = status;

  // Superconstrutor
  m.Flail.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneFlail, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Flail.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneFlail );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Mangual';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Manguais não são muito precisos, mas, por conseguirem desferir ataques em rápida sucessão, eventualmente acertam alguma coisa.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 5,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MundaneFlail.prototype = Object.create( m.Flail.prototype, {
  // Construtor
  constructor: { value: MundaneFlail }
} );
