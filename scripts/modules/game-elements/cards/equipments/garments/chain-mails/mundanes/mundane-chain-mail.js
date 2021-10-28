// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneChainMail = function ( config ) {
  // Iniciação de propriedades
  MundaneChainMail.init( this );

  // Identificadores
  var size = config?.size ?? 'medium',
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-chain-mail`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.ChainMail.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneChainMail, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.ChainMail.init( garment );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof MundaneChainMail );

      // Atribuição de propriedades de 'content'
      let content = garment.content;

      /// Título
      content.title = 'Cota de Malhas';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Cotas de malhas são formadas por argolas metálicas entrelaçadas. Eficazes mormente contra cortes, também protegem contra pequenas correntes elétricas quando com elos em um circuito até o chão.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Categoria
      typeset.grade = 'normal';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 2,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MundaneChainMail.prototype = Object.create( m.ChainMail.prototype, {
  // Construtor
  constructor: { value: MundaneChainMail }
} );
