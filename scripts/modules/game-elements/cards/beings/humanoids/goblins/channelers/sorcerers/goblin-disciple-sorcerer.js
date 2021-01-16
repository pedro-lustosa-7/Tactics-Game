// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GoblinDiscipleSorcerer = function ( config ) {
  // Iniciação de propriedades
  GoblinDiscipleSorcerer.init( this );

  // Superconstrutor
  m.Goblin.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 1;
    arcana.enoth = -1;
    arcana.powth = 2;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( GoblinDiscipleSorcerer, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Goblin.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GoblinDiscipleSorcerer );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'goblin-disciple-sorcerer';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Feiticeiro Discípulo';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Goblines canalizadores costumam comandar sua malta. A mortalidade entre eles, porém, é elevada, pois apenas um punhado conquista espaço em alguma posição cobiçada.';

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
GoblinDiscipleSorcerer.prototype = Object.create( m.Goblin.prototype, {
  // Construtor
  constructor: { value: GoblinDiscipleSorcerer }
} );
