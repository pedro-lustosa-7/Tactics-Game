// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfSpearman = function ( config ) {
  // Iniciação de propriedades
  ElfSpearman.init( this );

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
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 2, 'spear' );

        // Armas
        this.equip( new m.MundaneRanseur() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'spear' );

        // Armas
        this.equip( new m.MundaneRanseur() );

        // Trajes
        this.equip( new m.MundaneGambeson() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 4, 'spear' );

        // Armas
        this.equip( new m.MundaneRanseur() );
        this.equip( new m.MundaneSpear() );

        // Trajes
        this.equip( new m.MundaneGambeson() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 5, 'spear' );

        // Armas
        this.equip( new m.MundaneRanseur( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneSpear( { status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( ElfSpearman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Elf.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof ElfSpearman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Elfos usam lanceiros apenas para guerras. Ainda que, com isso, lanceiros dedicados sejam raros, a destreza dos elfos lhes permite dominar o manejo de lanças em pouco tempo.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'spearman';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
ElfSpearman.prototype = Object.create( m.Elf.prototype, {
  // Construtor
  constructor: { value: ElfSpearman }
} );
