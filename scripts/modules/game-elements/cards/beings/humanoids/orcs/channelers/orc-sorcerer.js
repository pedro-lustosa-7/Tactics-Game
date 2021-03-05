// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcSorcerer = function ( config ) {
  // Iniciação de propriedades
  OrcSorcerer.init( this );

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
  content.title = `Feiticeiro ${ content.getDisplayStatus( status ) }`;

  //// Tipagem

  ///// Experiência
  { let experience = typeset.experience;

    // Posição
    experience.status = status;

    // Nível
    experience.level = level;
  }

  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    switch( typeset.experience.level ) {
      case 1:
        arcana.enoth = +1;
        arcana.voth = -1;
        arcana.faoth = +1;
        break;
      case 2:
        arcana.enoth = +2;
        arcana.voth = -1;
        arcana.faoth = +2;
        break;
      case 3:
        arcana.enoth = +3;
        arcana.voth = -1;
        arcana.faoth = +3;
        break;
      case 4:
        arcana.enoth = +5;
        arcana.voth = -1;
        arcana.faoth = +3;
    }

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( OrcSorcerer, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Orc.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof OrcSorcerer );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Orcas por padrão são servis aos homens, mas as com energia mágica são promovidas para xamãs, atuando, por extensão, como alicerces morais e espirituais de sua tribo.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'sorcerer';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
OrcSorcerer.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: OrcSorcerer }
} );
