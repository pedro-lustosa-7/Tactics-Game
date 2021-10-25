// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeWizard = function ( config ) {
  // Iniciação de propriedades
  GnomeWizard.init( this );

  // Identificadores
  var level = config?.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ],
      status = ( function() {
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
  if( m.app.isInDevelopment ) m.oAssert( [ 1, 2, 3, 4 ].includes( level ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${typeset.race}-${status}-${typeset.role.name}`;

  /// Conteúdo

  //// Título
  content.title = `${ m.displayTexts.getRoleName( typeset.role.name ) } ${ m.displayTexts.getExperienceStatus( status ) }`;

  //// Tipagem

  ///// Experiência
  experience: {
    let experience = typeset.experience;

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
  stats: {
    let [ channeling, paths ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.paths ];

    // De canalizador
    switch( typeset.experience.level ) {
      case 1:
        paths.metoth.skill = 1;
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'positive', 1 ];
        [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 1 ];
        [ paths.faoth.polarity, paths.faoth.skill ] = [ 'negative', 1 ];
        break;
      case 2:
        paths.metoth.skill = 2;
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'positive', 2 ];
        [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 1 ];
        [ paths.faoth.polarity, paths.faoth.skill ] = [ 'negative', 1 ];
        break;
      case 3:
        paths.metoth.skill = 3;
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'positive', 2 ];
        [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 1 ];
        [ paths.faoth.polarity, paths.faoth.skill ] = [ 'negative', 2 ];
        break;
      case 4:
        paths.metoth.skill = 3;
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'positive', 3 ];
        [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 1 ];
        [ paths.faoth.polarity, paths.faoth.skill ] = [ 'negative', 3 ];
    }

    // Definição de configurações finais de canalização
    channeling.close();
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
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof GnomeWizard );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Gnomos magos costumam ser polímatas. Muitos atuam como educadores, ensinando novas gerações a controlar e a usar responsavelmente sua capacidade mágica.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'wizard';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
GnomeWizard.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeWizard }
} );
