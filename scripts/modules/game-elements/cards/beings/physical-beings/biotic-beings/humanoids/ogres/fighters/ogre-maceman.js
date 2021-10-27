// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreMaceman = function ( config ) {
  // Iniciação de propriedades
  OgreMaceman.init( this );

  // Identificadores
  var level = config?.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ],
      status = ( function() {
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
  m.Ogre.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 1, 'club' );

        // Armas
        this.equip( new m.MundaneClub( { size: 'large' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'club' );
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.MundaneClub( { size: 'large', status: 'masterpiece' } ) );
        this.equip( new m.MundaneBuckler( { size: 'large' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'large' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'club' );
        fighting.increase( 2, 'shield' );

        // Armas
        this.equip( new m.MundaneSpikedClub( { size: 'large' } ) );
        this.equip( new m.MundaneBuckler( { size: 'large' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'large' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'club' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.MundaneSpikedClub( { size: 'large', status: 'masterpiece' } ) );
        this.equip( new m.MundaneBuckler( { size: 'large', status: 'masterpiece' } ) );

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
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof OgreMaceman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Em aldeias ogras, claveiros são por padrão guerreiros de segunda classe: homens de porte físico mediano, que constituem a maior parte [dos lutadores/da população masculina] de sua aldeia.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'maceman';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
OgreMaceman.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: OgreMaceman }
} );
