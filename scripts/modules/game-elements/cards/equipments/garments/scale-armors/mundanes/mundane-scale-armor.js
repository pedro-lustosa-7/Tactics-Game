// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneScaleArmor = function ( config ) {
  // Iniciação de propriedades
  MundaneScaleArmor.init( this );

  // Identificadores
  var size = config?.size ?? 'medium',
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-scale-armor`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.ScaleArmor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneScaleArmor, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.ScaleArmor.init( garment );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof MundaneScaleArmor );

      // Atribuição de propriedades de 'content'
      let content = garment.content;

      /// Título
      content.title = 'Armadura Escamada';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Armaduras escamadas são melhores do que cotas de malhas na proteção contra concussões e perfurações, mas à custa de menor cobertura.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Posição
      typeset.status = 'normal';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 2,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MundaneScaleArmor.prototype = Object.create( m.ScaleArmor.prototype, {
  // Construtor
  constructor: { value: MundaneScaleArmor }
} );
