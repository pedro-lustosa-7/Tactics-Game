// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingDiscipleSorcerer = function ( config ) {
  // Iniciação de propriedades
  HalfingDiscipleSorcerer.init( this );

  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.powth = 2;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( HalfingDiscipleSorcerer, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Halfing.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HalfingDiscipleSorcerer );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'halfing-disciple-sorcerer';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Feiticeiro Discípulo';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'A fragilidade de halfings leva muitas de suas vilas a integrarem seus canalizadores a um pelotão de powthês, prontos para defendê-la em embates arriscados demais para lanças e fundas.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'sorcerer';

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
HalfingDiscipleSorcerer.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: HalfingDiscipleSorcerer }
} );
