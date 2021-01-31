// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneChainMail = function ( config ) {
  // Iniciação de propriedades
  MundaneChainMail.init( this );

  // Identificadores
  var [ size = 'medium', status ] = [ config?.size, 'normal' ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-chain-mail`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.ChainMail.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneChainMail, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.ChainMail.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof MundaneChainMail );

      // Atribuição de propriedades de 'content'
      let content = armor.content;

      /// Título
      content.title = 'Cota de Malhas';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Cotas de malhas são compostas por argolas metálicas entrelaçadas. Seu portador adquire boa proteção contra cortes, mas ainda é vulnerável a concussões.';
    }
  }
} );

/// Propriedades do protótipo
MundaneChainMail.prototype = Object.create( m.ChainMail.prototype, {
  // Construtor
  constructor: { value: MundaneChainMail }
} );
