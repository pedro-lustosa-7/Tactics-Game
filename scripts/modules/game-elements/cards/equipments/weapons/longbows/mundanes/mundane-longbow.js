// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneLongbow = function ( config ) {
  // Iniciação de propriedades
  MundaneLongbow.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-longbow`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Longbow.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneLongbow, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Longbow.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneLongbow );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Arco Longo';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Arcos longos são mais letais do que arcos mais curtos, porém apenas arqueiros com substancial força física conseguem os usar adequadamente.';
    }
  }
} );

/// Propriedades do protótipo
MundaneLongbow.prototype = Object.create( m.Longbow.prototype, {
  // Construtor
  constructor: { value: MundaneLongbow }
} );
