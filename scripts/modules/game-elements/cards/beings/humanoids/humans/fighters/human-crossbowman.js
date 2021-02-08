// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanCrossbowman = function ( config ) {
  // Iniciação de propriedades
  HumanCrossbowman.init( this );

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
  content.title = `Besteiro ${ content.displayStatus( level ) }`;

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
        fighting.increase( 1, 'crossbow' );

        this.equip( new m.MundaneCrossbow() );
        break;
      case 2:
        fighting.increase( 2, 'crossbow' );
        fighting.increase( 1, 'sword' );

        this.equip( new m.MundaneCrossbow() );
        this.equip( new m.MundaneFalchion() );
        break;
      case 3:
        fighting.increase( 3, 'crossbow' );
        fighting.increase( 1, 'sword' );

        this.equip( new m.MundaneCrossbow() );
        this.equip( new m.MundaneFalchion() );
        this.equip( new m.MundaneGambeson() );
        break;
      case 4:
        fighting.increase( 4, 'crossbow' );
        fighting.increase( 2, 'sword' );

        this.equip( new m.MundaneCrossbow() );
        this.equip( new m.MundaneFalchion() );
        this.equip( new m.MundaneGambeson() );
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
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanCrossbowman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Pela facilidade de treinamento, besteiros costumam representar a maior parte dos disparadores de exércitos humanos contemporâneos.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'crossbowman';
    }
  }
} );

/// Propriedades do protótipo
HumanCrossbowman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanCrossbowman }
} );
