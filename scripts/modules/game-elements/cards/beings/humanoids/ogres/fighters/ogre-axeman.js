// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreAxeman = function ( config ) {
  // Iniciação de propriedades
  OgreAxeman.init( this );

  // Identificadores
  var level = config?.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  var status =
    ( function() {
      switch( level ) {
        case 1:
          return 'rookie';
        case 2:
          return 'regular';
        case 3:
          return 'veteran';
        case 4:
          return 'elite';
      }
    } )();

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 1, 2, 3, 4 ].includes( level ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${typeset.race}-${status}-${typeset.role.name}`;

  /// Conteúdo

  //// Título
  content.title = `${ m.displayTexts.getRoleName( typeset.role.name ) } ${ m.displayTexts.getExperienceStatus( status ) }`;

  //// Tipagem

  ///// Experiência
  { let experience = typeset.experience;

    // Posição
    experience.status = status;

    // Nível
    experience.level = level;
  }

  // Superconstrutor
  m.Ogre.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 2, 'axe' );
        fighting.increase( 1, 'unarmed' );

        // Armas
        this.equip( new m.MundaneBattleAxe( { size: 'large' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'axe' );
        fighting.increase( 2, 'unarmed' );

        // Armas
        this.equip( new m.MundaneBattleAxe( { size: 'large' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'large' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 5, 'axe' );
        fighting.increase( 2, 'unarmed' );

        // Armas
        this.equip( new m.MundaneBardiche( { size: 'large' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'large' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 7, 'axe' );
        fighting.increase( 3, 'unarmed' );

        // Armas
        this.equip( new m.MundaneBardiche( { size: 'large', status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'large' } ) );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( OgreAxeman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Ogre.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof OgreAxeman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Os ogros mais robustos de uma aldeia costumam ser escolhidos para – geralmente, enquanto machadeiros – serem seus guerreiros de primeira classe, a lidarem com guerras e com a administração da aldeia.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'axeman';
    }
  }
} );

/// Propriedades do protótipo
OgreAxeman.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: OgreAxeman }
} );
