// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreAdeptWizard = function ( config ) {
  // Iniciação de propriedades
  OgreAdeptWizard.init( this );

  // Superconstrutor
  m.Ogre.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 3;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( OgreAdeptWizard, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Ogre.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof OgreAdeptWizard );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'ogre-adept-wizard';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Mago Adepto';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Por superstição, ogros costumam proibir a prática de magia em sua sociedade. Todavia, eles permitem que alguns desenvolvam sua energia mágica para que atuem como o antídoto desse veneno.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'wizard';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'adept';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
OgreAdeptWizard.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: OgreAdeptWizard }
} );
