// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeMasterTheurgist = function ( config ) {
  // Iniciação de propriedades
  GnomeMasterTheurgist.init( this );

  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 2;
    arcana.enoth = +1;
    arcana.voth = +5;
    arcana.faoth = +1;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( GnomeMasterTheurgist, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Gnome.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GnomeMasterTheurgist );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'gnome-master-theurgist';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Teurgo Mestre';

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
      experience.status = 'master';
    }
  }
} );

/// Propriedades do protótipo
GnomeMasterTheurgist.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeMasterTheurgist }
} );
