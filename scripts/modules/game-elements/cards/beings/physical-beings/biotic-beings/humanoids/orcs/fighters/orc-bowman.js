// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcBowman = function ( config ) {
  // Iniciação de propriedades
  OrcBowman.init( this );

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
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 2, 'bow' );

        // Armas
        this.equip( new m.MundaneLongbow() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'bow' );

        // Armas
        this.equip( new m.MundaneLongbow() );
        this.equip( new m.MundaneClub() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 4, 'bow' );

        // Armas
        this.equip( new m.MundaneLongbow() );
        this.equip( new m.MundaneClub() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 5, 'bow' );

        // Armas
        this.equip( new m.MundaneLongbow( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneClub() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( OrcBowman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Orc.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof OrcBowman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Embora careçam de destreza para terem arqueiros tão exímios quanto os de outras raças, a força dos orques lhes permite usar arcos mais potentes do que os de humanoides de tamanho similar.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'bowman';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
OrcBowman.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: OrcBowman }
} );
