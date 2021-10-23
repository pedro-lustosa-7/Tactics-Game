// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingBowman = function ( config ) {
  // Iniciação de propriedades
  HalfingBowman.init( this );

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
  m.Halfing.call( this, config );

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
        this.equip( new m.MundaneShortbow( { size: 'small' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 4, 'bow' );

        // Armas
        this.equip( new m.MundaneShortbow( { size: 'small' } ) );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.Shortbow ).equip( new m.Pitch() );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 5, 'bow' );

        // Armas
        this.equip( new m.MundaneShortbow( { size: 'small' } ) );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.Shortbow ).equip( new m.Pitch() );

        // Trajes
        this.equip( new m.MundaneBrigandine( { size: 'small' } ) );
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 6, 'bow' );

        // Armas
        this.equip( new m.MundaneLongbow( { size: 'small' } ) );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.Longbow ).equip( new m.Pitch() );

        // Trajes
        this.equip( new m.MundaneBrigandine( { size: 'small' } ) );
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( HalfingBowman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Halfing.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof HalfingBowman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Embora seja incomun vilas halfings treinarem arqueiros dedicados, muitas incentivam a prática da arquearia organizando competições de tiro com arco.';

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
HalfingBowman.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: HalfingBowman }
} );
