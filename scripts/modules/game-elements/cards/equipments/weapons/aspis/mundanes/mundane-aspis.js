// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneAspis = function ( config ) {
  // Iniciação de propriedades
  MundaneAspis.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-aspis`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Aspis.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneAspis, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Aspis.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneAspis );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Áspide';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Áspides são escudos redondos de madeira revestida em bronze. Oferecem boa proteção, mas à custa de uma mobilidade muito reduzida.';
    }
  }
} );

/// Propriedades do protótipo
MundaneAspis.prototype = Object.create( m.Aspis.prototype, {
  // Construtor
  constructor: { value: MundaneAspis }
} );
