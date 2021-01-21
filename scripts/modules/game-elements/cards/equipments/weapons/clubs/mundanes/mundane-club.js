// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneClub = function ( config ) {
  // Iniciação de propriedades
  MundaneClub.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-club`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Club.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneClub, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Club.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneClub );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Porrete Liso Mundano';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Ainda que haja armas mais sofisticadas para cada situação de luta, em muitas um simples porrete pode bastar.';
    }
  }
} );

/// Propriedades do protótipo
MundaneClub.prototype = Object.create( m.Club.prototype, {
  // Construtor
  constructor: { value: MundaneClub }
} );
