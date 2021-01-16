// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeNoviceWizard = function ( config ) {
  // Iniciação de propriedades
  GnomeNoviceWizard.init( this );

  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 2;
    arcana.voth = +1;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( GnomeNoviceWizard, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Gnome.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GnomeNoviceWizard );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'gnome-novice-wizard';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Mago Noviço';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Gnomos magos costumam ser polímatas. Muitos atuam como pedagogos, instruindo sobre o controle e o uso responsável da energia mágica.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'wizard';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'novice';
    }
  }
} );

/// Propriedades do protótipo
GnomeNoviceWizard.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeNoviceWizard }
} );
