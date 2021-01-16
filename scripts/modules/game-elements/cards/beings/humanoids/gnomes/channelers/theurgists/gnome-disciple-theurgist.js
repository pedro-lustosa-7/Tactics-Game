// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeDiscipleTheurgist = function ( config ) {
  // Iniciação de propriedades
  GnomeDiscipleTheurgist.init( this );

  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 2;
    arcana.voth = +3;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( GnomeDiscipleTheurgist, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Gnome.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GnomeDiscipleTheurgist );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'gnome-disciple-theurgist';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Teurgo Discípulo';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Reza a lenda que a energia mágica de gnomos é uma dádiva de Celéstia. A seus teurgos cabe intermediar relações com entes celestiais, na expectativa de que ela nunca deixe de verter.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'theurgist';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'disciple';
    }
  }
} );

/// Propriedades do protótipo
GnomeDiscipleTheurgist.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeDiscipleTheurgist }
} );
