// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneFlangedMace = function ( config ) {
  // Iniciação de propriedades
  MundaneFlangedMace.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-flanged-mace`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.FlangedMace.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneFlangedMace, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.FlangedMace.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneFlangedMace );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Maça Flangeada Mundana';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Maças flangeadas contrapõem, sobretudo, armaduras pesadas, pois suas flanges minimizam o risco de colisões contra elas serem defletidas.';
    }
  }
} );

/// Propriedades do protótipo
MundaneFlangedMace.prototype = Object.create( m.FlangedMace.prototype, {
  // Construtor
  constructor: { value: MundaneFlangedMace }
} );
