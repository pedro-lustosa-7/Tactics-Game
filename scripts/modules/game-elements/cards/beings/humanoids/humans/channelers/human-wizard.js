// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanWizard = function ( config ) {
  // Iniciação de propriedades
  HumanWizard.init( this );

  // Identificadores
  var level = config?.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  var status =
    ( function() {
      switch( level ) {
        case 1:
          return 'novice';
        case 2:
          return 'disciple';
        case 3:
          return 'adept';
        case 4:
          return 'master';
      }
    } )();

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 1, 2, 3, 4 ].includes( level ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${typeset.race}-${status}-${typeset.role.name}`;

  /// Conteúdo

  //// Título
  content.title = `Mago ${ content.getDisplayStatus( status ) }`;

  //// Tipagem

  ///// Experiência
  { let experience = typeset.experience;

    // Posição
    experience.status = status;

    // Nível
    experience.level = level;
  }

  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    switch( typeset.experience.level ) {
      case 1:
        arcana.metoth = 3;
        break;
      case 2:
        arcana.metoth = 3;
        arcana.voth = +1;
        arcana.faoth = -1;
        break;
      case 3:
        arcana.metoth = 4;
        arcana.voth = +1;
        arcana.faoth = -2;
        break;
      case 4:
        arcana.metoth = 4;
        arcana.voth = +2;
        arcana.faoth = -3;
    }

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanWizard, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanWizard );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Poucos são os que atendem aos requisitos para ingressar em academias arcanas, geralmente regulamentadas pelo clero. Mas não se poupam recursos para que estes adestrem sua energia mágica.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'wizard';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
HumanWizard.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanWizard }
} );
