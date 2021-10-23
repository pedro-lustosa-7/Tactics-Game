// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfBowman = function ( config ) {
  // Iniciação de propriedades
  ElfBowman.init( this );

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
        fighting.increase( 3, 'bow' );

        // Armas
        this.equip( new m.MundaneShortbow() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 4, 'bow' );
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneShortbow() );
        this.equip( new m.MundaneFalchion() );

        // Trajes
        this.equip( new m.MundaneGambeson() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 6, 'bow' );
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneShortbow() );
        this.equip( new m.MundaneFalchion() );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.Shortbow ).equip( new m.Poison() );

        // Trajes
        this.equip( new m.MundaneGambeson() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 7, 'bow' );
        fighting.increase( 3, 'sword' );

        // Armas
        this.equip( new m.MundaneShortbow( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneFalchion() );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.Shortbow ).equip( new m.Poison() );

        // Trajes
        this.equip( new m.MundaneGambeson() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( ElfBowman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Elf.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof ElfBowman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Elfos têm facilidade para disparar flechas em rápida sucessão, e sem que isso afete sua pontaria. Contudo, por em geral terem pouca força física, o uso de arcos longos é raro entre eles.';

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
ElfBowman.prototype = Object.create( m.Elf.prototype, {
  // Construtor
  constructor: { value: ElfBowman }
} );
