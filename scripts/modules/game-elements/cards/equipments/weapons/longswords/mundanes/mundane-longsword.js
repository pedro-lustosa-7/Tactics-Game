// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneLongsword = function ( config ) {
  // Iniciação de propriedades
  MundaneLongsword.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-longsword`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Status
  typeset.status = status;

  // Superconstrutor
  m.BastardSword.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneLongsword, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Longsword.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneLongsword );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Montante Mundana';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Para um desafortunado sem armadura, poucas armas brancas são mais letais do que uma montante habilmente manejada.';
    }
  }
} );

/// Propriedades do protótipo
MundaneLongsword.prototype = Object.create( m.Longsword.prototype, {
  // Construtor
  constructor: { value: MundaneLongsword }
} );
