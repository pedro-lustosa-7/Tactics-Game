// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanCrossbowman = function ( config ) {
  // Iniciação de propriedades
  HumanCrossbowman.init( this );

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
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 1, 'crossbow' );

        // Armas
        this.equip( new m.MundaneCrossbow() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'crossbow' );

        // Armas
        this.equip( new m.MundaneCrossbow() );

        // Apetrechos
        this.equip( new m.Pavise() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'crossbow' );

        // Armas
        this.equip( new m.MundaneCrossbow() );

        // Trajes
        this.equip( new m.MundaneGambeson() );

        // Apetrechos
        this.equip( new m.Pavise() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'crossbow' );

        // Armas
        this.equip( new m.MundaneCrossbow() );

        // Trajes
        this.equip( new m.MundaneGambeson() );

        // Apetrechos
        this.equip( new m.Pavise() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanCrossbowman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof HumanCrossbowman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Pela facilidade de treinamento, besteiros costumam representar a maior parte dos disparadores de exércitos humanos contemporâneos.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'crossbowman';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
HumanCrossbowman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanCrossbowman }
} );
