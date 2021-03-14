// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanAxeman = function ( config ) {
  // Iniciação de propriedades
  HumanAxeman.init( this );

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
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 1, 'axe' );

        // Armas
        this.equip( new m.MundanePollaxe() );

        // Trajes
        this.equip( new m.MundaneGambeson() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'axe' );

        // Armas
        this.equip( new m.MundanePollaxe() );

        // Trajes
        this.equip( new m.MundaneBrigandine() );
        this.equip( new m.MundaneGambeson() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'axe' );

        // Armas
        this.equip( new m.MundanePollaxe() );

        // Trajes
        this.equip( new m.MundanePlateArmor() );
        this.equip( new m.MundaneGambeson() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'axe' );
        fighting.increase( 1, 'crossbow' );

        // Armas
        this.equip( new m.MundanePollaxe( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneCrossbow() );

        // Trajes
        this.equip( new m.MundanePlateArmor() );
        this.equip( new m.MundaneGambeson() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanAxeman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanAxeman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Machadeiros humanos geralmente são nobres versados no manejo da acha. Usam-na comumente em duelos, mas por vezes também a levam para guerras.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'axeman';
    }
  }
} );

/// Propriedades do protótipo
HumanAxeman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanAxeman }
} );
