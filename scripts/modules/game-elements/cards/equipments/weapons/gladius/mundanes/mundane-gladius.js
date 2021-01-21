// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneGladius = function ( config ) {
  // Iniciação de propriedades
  MundaneGladius.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-gladius`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Gladius.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneGladius, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Gladius.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneGladius );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Gládio Mundano';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Gládios eram o padrão de espadeiros até a metalurgia ter sido capaz de produzir espadas maiores. Mas ainda encontram certo uso entre combatentes inexperientes e civis.';
    }
  }
} );

/// Propriedades do protótipo
MundaneGladius.prototype = Object.create( m.Gladius.prototype, {
  // Construtor
  constructor: { value: MundaneGladius }
} );
