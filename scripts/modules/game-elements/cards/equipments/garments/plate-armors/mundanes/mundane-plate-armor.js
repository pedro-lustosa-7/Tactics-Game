// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundanePlateArmor = function ( config ) {
  // Iniciação de propriedades
  MundanePlateArmor.init( this );

  // Identificadores
  var size = config?.size ?? 'medium',
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-plate-armor`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.PlateArmor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundanePlateArmor, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.PlateArmor.init( garment );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof MundanePlateArmor );

      // Atribuição de propriedades de 'content'
      let content = garment.content;

      /// Título
      content.title = 'Armadura de Placas';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Entre armaduras mundanas, as de placas oferecem a melhor proteção geral, com ótima cobertura. Porém, seu alto custo de produção restringe seu uso apenas aos combatentes mais valiosos.';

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
MundanePlateArmor.prototype = Object.create( m.PlateArmor.prototype, {
  // Construtor
  constructor: { value: MundanePlateArmor }
} );
