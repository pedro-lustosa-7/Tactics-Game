// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeWizard = function ( config ) {
  // Iniciação de propriedades
  GnomeWizard.init( this );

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
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    switch( typeset.experience.level ) {
      case 1:
        arcana.metoth = 2;
        arcana.voth = +1;
        break;
      case 2:
        arcana.metoth = 2;
        arcana.enoth = +1;
        arcana.voth = +1;
        arcana.faoth = -1;
        break;
      case 3:
        arcana.metoth = 3;
        arcana.enoth = +2;
        arcana.voth = +1;
        arcana.faoth = -2;
        break;
      case 4:
        arcana.metoth = 3;
        arcana.enoth = +3;
        arcana.voth = +1;
        arcana.faoth = -3;
    }

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( GnomeWizard, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Gnome.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GnomeWizard );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Gnomos magos costumam ser polímatas. Muitos atuam como instrutores, educando as novas gerações sobre o controle e o uso responsável de sua energia mágica.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'wizard';
    }
  }
} );

/// Propriedades do protótipo
GnomeWizard.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeWizard }
} );
