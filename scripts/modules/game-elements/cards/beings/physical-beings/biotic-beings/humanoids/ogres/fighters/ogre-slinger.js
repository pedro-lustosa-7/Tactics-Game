// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreSlinger = function ( config ) {
  // Iniciação de propriedades
  OgreSlinger.init( this );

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
        fighting.increase( 2, 'sling' );

        // Armas
        this.equip( new m.MundaneSling( { size: 'large' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 4, 'sling' );

        // Armas
        this.equip( new m.MundaneSling( { size: 'large' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 5, 'sling' );

        // Armas
        this.equip( new m.MundaneSling( { size: 'large', status: 'masterpiece' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 6, 'sling' );

        // Armas
        this.equip( new m.MundaneSling( { size: 'large', status: 'masterpiece' } ) );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( OgreSlinger, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Ogre.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof OgreSlinger );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Ogros varões franzinos costumam ocupar posições desprestigiadas em sua aldeia. Os que, porém, desejam participar de embates geralmente são aceitos enquanto fundeiros.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'slinger';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
OgreSlinger.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: OgreSlinger }
} );
