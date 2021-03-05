// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneSpear = function ( config ) {
  // Iniciação de propriedades
  MundaneSpear.init( this );

  // Identificadores
  var [ size = 'medium', status = 'normal' ] = [ config?.size, config?.status ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 'normal', 'masterpiece' ].includes( status ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-spear`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Spear.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneSpear, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Spear.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof MundaneSpear );

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Título
      content.title = 'Lança';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Fáceis de massificar e de – até por civis – usar, poucos são os povos que nos campos de batalha não fazem de lanceiros seu combatente próximo nuclear.';
    }
  }
} );

/// Propriedades do protótipo
MundaneSpear.prototype = Object.create( m.Spear.prototype, {
  // Construtor
  constructor: { value: MundaneSpear }
} );
