// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanDiscipleWizard = function ( config ) {
  // Iniciação de propriedades
  HumanDiscipleWizard.init( this );

  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 3;
    arcana.voth = +1;
    arcana.faoth = -1;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanDiscipleWizard, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanDiscipleWizard );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'human-disciple-wizard';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Mago Discípulo';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Poucos são os que atendem aos requisitos para ingressar em academias arcanas, geralmente regulamentadas pelo clero. Mas não se poupam recursos para que estes adestrem sua energia mágica.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'wizard';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'disciple';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
HumanDiscipleWizard.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanDiscipleWizard }
} );
