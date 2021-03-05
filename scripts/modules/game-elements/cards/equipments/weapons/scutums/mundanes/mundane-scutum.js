// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneScutum = function ( config ) {
  // Iniciação de propriedades
  MundaneScutum.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-scutum`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Scutum.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneScutum, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Scutum.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneScutum );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Escutum';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Escutuns são escudos retangulares de madeira, capazes de cobrir seu portador por inteiro. Oferecem ótima proteção, mas são frágeis, e tendem a quebrar ante constantes colisões.';
    }
  }
} );

/// Propriedades do protótipo
MundaneScutum.prototype = Object.create( m.Scutum.prototype, {
  // Construtor
  constructor: { value: MundaneScutum }
} );
