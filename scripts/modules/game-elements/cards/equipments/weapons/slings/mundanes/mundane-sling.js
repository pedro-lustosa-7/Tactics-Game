// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneSling = function ( config ) {
  // Iniciação de propriedades
  MundaneSling.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-sling`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Sling.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneSling, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Sling.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneSling );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Funda';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Comumente, atiradores precisam praticar o uso da funda durante anos até estarem aptos a usá-la com eficácia no combate. Seus seixos, porém, em muitos casos são mais letais do que flechas.';
    }
  }
} );

/// Propriedades do protótipo
MundaneSling.prototype = Object.create( m.Sling.prototype, {
  // Construtor
  constructor: { value: MundaneSling }
} );
