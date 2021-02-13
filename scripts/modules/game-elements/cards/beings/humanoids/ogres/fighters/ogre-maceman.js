// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreMaceman = function ( config ) {
  // Iniciação de propriedades
  OgreMaceman.init( this );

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
  content.title = `Claveiro ${ content.displayStatus( level ) }`;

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
        fighting.increase( 1, 'club' );

        // Armas
        this.equip( new m.MundaneClub( { size: 'large' } ) );

        // Apetrechos
        this.equip( new m.Horn( { size: 'large' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'club' );
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.MundaneClub( { size: 'large', status: 'masterpiece' } ) );
        this.equip( new m.MundaneRondache( { size: 'large' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'club' );
        fighting.increase( 2, 'shield' );

        // Armas
        this.equip( new m.MundaneSpikedClub( { size: 'large' } ) );
        this.equip( new m.MundaneRondache( { size: 'large' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'large' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'club' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.MundaneSpikedClub( { size: 'large', status: 'masterpiece' } ) );
        this.equip( new m.MundaneRondache( { size: 'large' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'large' } ) );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( OgreMaceman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Ogre.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof OgreMaceman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Em uma aldeia ogra, claveiros são por padrão guerreiros de segunda classe: homens de porte físico mediano, que representam o corpo dos lutadores da aldeia e de sua população masculina.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'maceman';
    }
  }
} );

/// Propriedades do protótipo
OgreMaceman.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: OgreMaceman }
} );
