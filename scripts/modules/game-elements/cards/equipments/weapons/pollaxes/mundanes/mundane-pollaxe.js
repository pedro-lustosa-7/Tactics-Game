// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundanePollaxe = function ( config ) {
  // Iniciação de propriedades
  MundanePollaxe.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-pollaxe`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Pollaxe.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundanePollaxe, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Pollaxe.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundanePollaxe );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Acha';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Achas costumam ser as armas de haste mais estimadas pela nobreza. Abundam manuais que ensinam seu uso em duelos, e é comum que os campeões destes desde pequenos pratiquem o manejo de uma.';
    }
  }
} );

/// Propriedades do protótipo
MundanePollaxe.prototype = Object.create( m.Pollaxe.prototype, {
  // Construtor
  constructor: { value: MundanePollaxe }
} );
