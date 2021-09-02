// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneBattleAxe = function ( config ) {
  // Iniciação de propriedades
  MundaneBattleAxe.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-battle-axe`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Posição
  typeset.status = status;

  // Superconstrutor
  m.BattleAxe.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneBattleAxe, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.BattleAxe.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneBattleAxe );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Machado de Guerra';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Apesar de seu curto alcance, não é preciso muita destreza para que machados de guerra causem ferimentos fatais em quem atingem.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 5,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MundaneBattleAxe.prototype = Object.create( m.BattleAxe.prototype, {
  // Construtor
  constructor: { value: MundaneBattleAxe }
} );
