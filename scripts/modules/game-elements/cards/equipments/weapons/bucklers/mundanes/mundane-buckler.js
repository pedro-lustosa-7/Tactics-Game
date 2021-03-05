// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneBuckler = function ( config ) {
  // Iniciação de propriedades
  MundaneBuckler.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-buckler`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Buckler.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneBuckler, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Buckler.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneBuckler );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Broquel';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Broquéis são pequenos escudos redondos e, geralmente, metálicos, usados por os que desejam proteção básica no combate próximo sem uma perda de mobilidade.';
    }
  }
} );

/// Propriedades do protótipo
MundaneBuckler.prototype = Object.create( m.Buckler.prototype, {
  // Construtor
  constructor: { value: MundaneBuckler }
} );
