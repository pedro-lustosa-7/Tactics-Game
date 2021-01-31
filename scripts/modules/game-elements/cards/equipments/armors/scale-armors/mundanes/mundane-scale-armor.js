// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundaneScaleArmor = function ( config ) {
  // Iniciação de propriedades
  MundaneScaleArmor.init( this );

  // Identificadores
  var [ size = 'medium', status ] = [ config?.size, 'normal' ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-scale-armor`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.ScaleArmor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundaneScaleArmor, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.ScaleArmor.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof MundaneScaleArmor );

      // Atribuição de propriedades de 'content'
      let content = armor.content;

      /// Título
      content.title = 'Armadura de Escamas';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Armaduras de escamas são melhores do que cotas de malhas na proteção contra concussões e perfurações, mas à custa de menor cobertura.';
    }
  }
} );

/// Propriedades do protótipo
MundaneScaleArmor.prototype = Object.create( m.ScaleArmor.prototype, {
  // Construtor
  constructor: { value: MundaneScaleArmor }
} );
