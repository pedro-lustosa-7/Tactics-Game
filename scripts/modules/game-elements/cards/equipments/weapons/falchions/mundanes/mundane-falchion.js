// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneFalchion = function ( config ) {
  // Iniciação de propriedades
  MundaneFalchion.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-falchion`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Falchion.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneFalchion, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Falchion.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneFalchion );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Alfange Mundano';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Alfanges são velozes no ataque e na defesa. Em batalhas, costumam ser usados como arma secundária, por os que preferem não estar em engajamentos próximos se puderem evitar.';
    }
  }
} );

/// Propriedades do protótipo
MundaneFalchion.prototype = Object.create( m.Falchion.prototype, {
  // Construtor
  constructor: { value: MundaneFalchion }
} );
