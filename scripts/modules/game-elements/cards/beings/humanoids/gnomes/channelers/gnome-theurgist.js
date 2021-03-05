// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeTheurgist = function ( config ) {
  // Iniciação de propriedades
  GnomeTheurgist.init( this );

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
  content.title = `Teurgo ${ content.getDisplayStatus( status ) }`;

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
        arcana.metoth = 1;
        arcana.voth = +2;
        break;
      case 2:
        arcana.metoth = 2;
        arcana.voth = +3;
        break;
      case 3:
        arcana.metoth = 2;
        arcana.voth = +4;
        arcana.faoth = +1;
        break;
      case 4:
        arcana.metoth = 2;
        arcana.enoth = +1;
        arcana.voth = +5;
        arcana.faoth = +1;
    }

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( GnomeTheurgist, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Gnome.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GnomeTheurgist );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Reza a lenda que a energia mágica de gnomos é uma dádiva de Celéstia. Assim, a seus teurgos cabe intermediar relações com entes celestiais, na expectativa de que ela nunca deixe de verter.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'theurgist';
    }
  }
} );

/// Propriedades do protótipo
GnomeTheurgist.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeTheurgist }
} );
