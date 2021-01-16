// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanAdeptTheurgist = function ( config ) {
  // Iniciação de propriedades
  HumanAdeptTheurgist.init( this );

  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = +1;
    arcana.voth = +3;
    arcana.faoth = +2;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanAdeptTheurgist, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanAdeptTheurgist );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'human-adept-theurgist';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Teurgo Adepto';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Humanos tendem a se agrupar em templos para escutarem sermões de seus teurgos, que costumam os educar acerca de sua responsabilidade social e espiritual.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'theurgist';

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
HumanAdeptTheurgist.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanAdeptTheurgist }
} );
