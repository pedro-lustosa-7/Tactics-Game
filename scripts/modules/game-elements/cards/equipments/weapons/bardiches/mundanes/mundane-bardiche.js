// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneBardiche = function ( config ) {
  // Iniciação de propriedades
  MundaneBardiche.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-bardiche`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Bardiche.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneBardiche, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Bardiche.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneBardiche );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Bardiche';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Poucos são os que desprovidos de proteção arriscam enfrentar bardicheiros. Ainda menos são os que arriscariam uma segunda vez.';
    }
  }
} );

/// Propriedades do protótipo
MundaneBardiche.prototype = Object.create( m.Bardiche.prototype, {
  // Construtor
  constructor: { value: MundaneBardiche }
} );
