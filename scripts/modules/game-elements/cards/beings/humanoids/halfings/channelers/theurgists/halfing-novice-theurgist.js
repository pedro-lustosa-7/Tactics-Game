// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingNoviceTheurgist = function ( config ) {
  // Iniciação de propriedades
  HalfingNoviceTheurgist.init( this );

  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 1;
    arcana.faoth = +2;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( HalfingNoviceTheurgist, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Halfing.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HalfingNoviceTheurgist );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'halfing-novice-theurgist';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Teurgo Noviço';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Em vilas halfings, teurgos atuam como sábios e oráculos. Encarregam-se de lançar votos de prosperidade, e de aconselhar seu povo ante a presença de maus augúrios.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'theurgist';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'novice';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
HalfingNoviceTheurgist.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: HalfingNoviceTheurgist }
} );
