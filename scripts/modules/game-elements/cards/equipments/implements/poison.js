// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Poison = function ( config ) {
  // Iniciação de propriedades
  Poison.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'poison';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Poison, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Implement.init( implement );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( implement instanceof Poison );

      // Atribuição de propriedades de 'content'
      let content = implement.content;

      /// Título
      content.title = 'Veneno';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Uma dose de qualquer dos venenos mais potentes é suficiente para em pouco tempo tombar até as maiores criaturas.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Empunhadura
      typeset.wielding = 'no-handed';

      /// Peso
      typeset.weight = 'light';

      /// Condição
      typeset.status = 'normal';

      /// Vinculamento
      typeset.attachability = [ m.Weapon ];

      /// Uso
      typeset.usage = 'dynamic';
    }
  }
} );

/// Propriedades do protótipo
Poison.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: Poison }
} );
