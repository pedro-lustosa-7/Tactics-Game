// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MundanePlateArmor = function ( config ) {
  // Iniciação de propriedades
  MundanePlateArmor.init( this );

  // Identificadores
  var [ size = 'medium', status ] = [ config?.size, 'normal' ],
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${status}-${size}-plate-armor`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Condição
  typeset.status = status;

  // Superconstrutor
  m.PlateArmor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MundanePlateArmor, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.PlateArmor.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof MundanePlateArmor );

      // Atribuição de propriedades de 'content'
      let content = armor.content;

      /// Título
      content.title = 'Armadura de Placas';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Armaduras de placas oferecem ótima cobertura, e a melhor proteção contra perfurações e cortes. Por serem caras, costumam ser usadas apenas por combatentes valiosos.';
    }
  }
} );

/// Propriedades do protótipo
MundanePlateArmor.prototype = Object.create( m.PlateArmor.prototype, {
  // Construtor
  constructor: { value: MundanePlateArmor }
} );
