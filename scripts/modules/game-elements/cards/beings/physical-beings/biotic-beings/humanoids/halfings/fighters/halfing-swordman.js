// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingSwordman = function ( config ) {
  // Iniciação de propriedades
  HalfingSwordman.init( this );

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
        fighting.increase( 2, 'sword' );
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.MundaneFalchion( { size: 'small' } ) );
        this.equip( new m.MundaneBuckler( { size: 'small' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'sword' );
        fighting.increase( 2, 'shield' );

        // Armas
        this.equip( new m.MundaneFalchion( { size: 'small' } ) );
        this.equip( new m.MundaneRondache( { size: 'small' } ) );

        // Trajes
        this.equip( new m.MundaneBrigandine( { size: 'small' } ) );
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 4, 'sword' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.MundaneBastardSword( { size: 'small' } ) );
        this.equip( new m.MundaneRondache( { size: 'small' } ) );

        // Trajes
        this.equip( new m.MundaneBrigandine( { size: 'small' } ) );
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 5, 'sword' );
        fighting.increase( 4, 'shield' );

        // Armas
        this.equip( new m.MundaneBastardSword( { size: 'small' } ) );
        this.equip( new m.MundaneScutum( { size: 'small' } ) );

        // Trajes
        this.equip( new m.MundaneBrigandine( { size: 'small' } ) );
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( HalfingSwordman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Halfing.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof HalfingSwordman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Halfings costumam praticar o uso de espadas somente com intento esportivo. Nas vilas em que são treinados para combates reais, em geral atuam apenas como guardas.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'swordman';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
HalfingSwordman.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: HalfingSwordman }
} );
