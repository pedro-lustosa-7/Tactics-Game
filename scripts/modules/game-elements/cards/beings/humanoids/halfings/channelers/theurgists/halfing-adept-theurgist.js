// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingAdeptTheurgist = function ( config ) {
  // Iniciação de propriedades
  HalfingAdeptTheurgist.init( this );

  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 3;
    arcana.faoth = +4;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( HalfingAdeptTheurgist, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Halfing.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HalfingAdeptTheurgist );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'halfing-adept-theurgist';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Teurgo Adepto';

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
      experience.status = 'adept';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
HalfingAdeptTheurgist.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: HalfingAdeptTheurgist }
} );
