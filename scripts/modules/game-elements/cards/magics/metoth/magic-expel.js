// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicExpel = function ( config ) {
  // Iniciação de propriedades
  MagicExpel.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicExpel, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicExpel );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-expel';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Expelir';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Testando.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Uso
      typeset.usage = 'dynamic';

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Alcance
      stats.range = 'R1';

      /// Velocidade
      stats.speed = 1;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Testando efeitos.';
    }
  }
} );

/// Propriedades do protótipo
MagicExpel.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicExpel }
} );
