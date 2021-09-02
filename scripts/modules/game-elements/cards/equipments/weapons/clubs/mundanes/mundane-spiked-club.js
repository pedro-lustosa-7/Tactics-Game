// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneSpikedClub = function ( config ) {
  // Iniciação de propriedades
  MundaneSpikedClub.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-spiked-club`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Posição
  typeset.status = status;

  // Superconstrutor
  m.Club.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneSpikedClub, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Club.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneSpikedClub );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Porrete Cravado';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Quando em dúvida se um simples porrete resolverá um engajamento, povos rústicos costumam adicionar cravas a ele.';

      // Atribuição de propriedades de 'content.stats.effectivity.current.attacks'
      let attacks = weapon.content.stats.effectivity.current.attacks;

      /// Ataques
      attacks.find( attack => attack.name == 'bash' ).damage.pierce = 1;
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 5,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MundaneSpikedClub.prototype = Object.create( m.Club.prototype, {
  // Construtor
  constructor: { value: MundaneSpikedClub }
} );
