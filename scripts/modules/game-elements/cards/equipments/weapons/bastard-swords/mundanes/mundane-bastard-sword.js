// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneBastardSword = function ( config ) {
  // Iniciação de propriedades
  MundaneBastardSword.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-bastard-sword`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.BastardSword.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneBastardSword, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.BastardSword.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneBastardSword );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Espada Bastarda Mundana';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Chama-se de bastarda qualquer espada pequena o suficiente para o uso com uma mão, mas grande o suficiente para aumentar seu desempenho quando empunhada com duas mãos.';
    }
  }
} );

/// Propriedades do protótipo
MundaneBastardSword.prototype = Object.create( m.BastardSword.prototype, {
  // Construtor
  constructor: { value: MundaneBastardSword }
} );
