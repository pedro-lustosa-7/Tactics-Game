// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneBrigandine = function ( config ) {
  // Iniciação de propriedades
  MundaneBrigandine.init( this );

  // Identificadores
  var [ size = 'medium', status ] = [ config?.size, 'normal' ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-brigandine`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.Brigandine.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneBrigandine, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.Brigandine.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof MundaneBrigandine );

      // Atribuição de propriedades de 'content'
      let content = armor.content;

      /// Título
      content.title = 'Brigantina';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Brigantinas, vestimentas têxteis com placas de metal internas, são muito eficazes na proteção contra perfurações e cortes. Sua cobertura, porém, é relativamente pequena.';
    }
  }
} );

/// Propriedades do protótipo
MundaneBrigandine.prototype = Object.create( m.Brigandine.prototype, {
  // Construtor
  constructor: { value: MundaneBrigandine }
} );
