// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Cover = function ( config ) {
  // Iniciação de propriedades
  Cover.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'cover';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Cover, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Implement.init( implement );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( implement instanceof Cover );

      // Atribuição de propriedades de 'content'
      let content = implement.content;

      /// Título
      content.title = 'Anteparo';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Anteparos são usados para diminuir o risco de projéteis atingirem os que se assentam em regiões-chave de campos de batalha.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Empunhadura
      typeset.wielding = 'no-handed';

      /// Peso
      typeset.weight = 'light';

      /// Condição
      typeset.status = 'normal';

      /// Vinculamento
      typeset.attachability = [ m.CardSlot ];

      /// Uso
      typeset.usage = 'static';
    }
  }
} );

/// Propriedades do protótipo
Cover.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: Cover }
} );
