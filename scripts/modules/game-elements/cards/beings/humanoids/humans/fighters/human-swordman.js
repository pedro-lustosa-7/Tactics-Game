// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanSwordman = function ( config ) {
  // Iniciação de propriedades
  HumanSwordman.init( this );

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
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneLongsword() );

        // Trajes
        this.equip( new m.MundaneGambeson() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 4, 'sword' );

        // Armas
        this.equip( new m.MundaneLongsword() );

        // Trajes
        this.equip( new m.MundaneChainMail() );
        this.equip( new m.MundaneGambeson() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 5, 'sword' );

        // Armas
        this.equip( new m.MundaneLongsword() );

        // Trajes
        this.equip( new m.MundanePlateArmor() );
        this.equip( new m.MundaneGambeson() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 7, 'sword' );

        // Armas
        this.equip( new m.MundaneLongsword( { status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundanePlateArmor() );
        this.equip( new m.MundaneGambeson() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanSwordman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanSwordman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Espadeiros humanos costumam se dedicar, sobretudo, a duelos. Manuais de duelo, ancorados por uma tradição milenar, ensinam-nos a manejar espadas com requinte.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'swordman';
    }
  }
} );

/// Propriedades do protótipo
HumanSwordman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanSwordman }
} );
