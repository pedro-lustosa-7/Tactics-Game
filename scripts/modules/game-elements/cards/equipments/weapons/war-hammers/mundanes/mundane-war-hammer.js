// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneWarHammer = function ( config ) {
  // Iniciação de propriedades
  MundaneWarHammer.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-war-hammer`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.WarHammer.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneWarHammer, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.WarHammer.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneWarHammer );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Martelo de Guerra Mundano';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Martelos de guerra foram projetados para destruir armaduras pesadas – e quem quer que as esteja trajando.';
    }
  }
} );

/// Propriedades do protótipo
MundaneWarHammer.prototype = Object.create( m.WarHammer.prototype, {
  // Construtor
  constructor: { value: MundaneWarHammer }
} );
