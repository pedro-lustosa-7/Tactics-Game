// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeWarlock = function ( config ) {
  // Iniciação de propriedades
  GnomeWarlock.init( this );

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
  content.title = `Bruxo ${ content.getDisplayStatus( status ) }`;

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
        arcana.enoth = -1;
        arcana.voth = -2;
        break;
      case 2:
        arcana.enoth = -1;
        arcana.voth = -3;
        arcana.faoth = -1;
        break;
      case 3:
        arcana.enoth = -2;
        arcana.voth = -4;
        arcana.faoth = -1;
        break;
      case 4:
        arcana.enoth = -2;
        arcana.voth = -5;
        arcana.faoth = -2;
    }

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( GnomeWarlock, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Gnome.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GnomeWarlock );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Nenhum gnomo precisa de pactos para canalizar. Seus bruxos, pois, são os com aval para submissão de entes abissais, a fim de usá-los para o bem comum de sua sociedade.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'warlock';
    }
  }
} );

/// Propriedades do protótipo
GnomeWarlock.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeWarlock }
} );
