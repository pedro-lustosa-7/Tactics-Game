// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneGada = function ( config ) {
  // Iniciação de propriedades
  MundaneGada.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-gada`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Posição
  typeset.status = status;

  // Superconstrutor
  m.Gada.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneGada, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Gada.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof MundaneGada );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Gada';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Apenas os mais robustos dos combatentes conseguem manejar gadas com eficácia. Mas, nessas ocasiões, sua contribuição em batalhas não costuma passar despercebida.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 5,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MundaneGada.prototype = Object.create( m.Gada.prototype, {
  // Construtor
  constructor: { value: MundaneGada }
} );
