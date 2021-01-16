// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanAdeptWarlock = function ( config ) {
  // Iniciação de propriedades
  HumanAdeptWarlock.init( this );

  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 1;
    arcana.powth = 2;
    arcana.voth = -3;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanAdeptWarlock, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanAdeptWarlock );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'human-adept-warlock';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Bruxo Adepto';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'A riqueza e o poder seduzem muitos humanos a pactos com entidades abissais, ainda que sua sociedade costume queimar vivo quem encontra praticando bruxaria.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'warlock';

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
HumanAdeptWarlock.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanAdeptWarlock }
} );
