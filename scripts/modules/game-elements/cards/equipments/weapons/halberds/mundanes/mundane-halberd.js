// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneHalberd = function ( config ) {
  // Iniciação de propriedades
  MundaneHalberd.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-halberd`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Halberd.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneHalberd, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Halberd.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneHalberd );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Alabarda';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Alabardas costumam ser portadas por lanceiros experientes, e são temidas tanto por sua capacidade de corte quanto por sua capacidade de perfuração.';
    }
  }
} );

/// Propriedades do protótipo
MundaneHalberd.prototype = Object.create( m.Halberd.prototype, {
  // Construtor
  constructor: { value: MundaneHalberd }
} );
