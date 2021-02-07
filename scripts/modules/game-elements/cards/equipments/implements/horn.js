// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Horn = function ( config ) {
  // Iniciação de propriedades
  Horn.init( this );

  // Identificadores
  var size = config?.size ?? 'medium',
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-horn`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  //// Estatísticas

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Horn, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Implement.init( implement );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( implement instanceof Horn );

      // Atribuição de propriedades de 'content'
      let content = implement.content;

      /// Título
      content.title = 'Berrante';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Em batalhas, berrantes são usados para orientar tropas quanto ao cumprimento de certa ação ou evento.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Empunhadura
      typeset.wielding = 'one-handed';

      /// Peso
      typeset.weight = 'light';

      /// Condição
      typeset.status = 'normal';

      /// Vinculamento
      typeset.attachability = [ m.Humanoid ];

      /// Uso
      typeset.usage = 'dynamic';
    }
  }
} );

/// Propriedades do protótipo
Horn.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: Horn }
} );
