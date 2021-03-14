// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GoblinCrossbowman = function ( config ) {
  // Iniciação de propriedades
  GoblinCrossbowman.init( this );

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
  content.title = `${ m.displayTexts.getRoleName( typeset.role.name ) } ${ m.displayTexts.getExperienceStatus( status ) }`;

  //// Tipagem

  ///// Experiência
  { let experience = typeset.experience;

    // Posição
    experience.status = status;

    // Nível
    experience.level = level;
  }

  // Superconstrutor
  m.Goblin.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 1, 'crossbow' );
        fighting.increase( 1, 'sword' );

        // Armas
        this.equip( new m.MundaneCrossbow( { size: 'small' } ) );
        this.equip( new m.MundaneGladius( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'crossbow' );
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneCrossbow( { size: 'small' } ) );
        this.equip( new m.MundaneGladius( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'crossbow' );
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneCrossbow( { size: 'small' } ) );
        this.equip( new m.MundaneGladius( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'crossbow' );
        fighting.increase( 3, 'sword' );

        // Armas
        this.equip( new m.MundaneCrossbow( { size: 'small' } ) );
        this.equip( new m.MundaneGladius( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( GoblinCrossbowman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Goblin.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GoblinCrossbowman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Goblines têm uma visão ruim, pelo que se sentem desconfortáveis usando armas de disparo. Mas para que as fêmeas de sua malta sejam úteis em batalha, costumam enviá-las com bestas quando possível.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'crossbowman';
    }
  }
} );

/// Propriedades do protótipo
GoblinCrossbowman.prototype = Object.create( m.Goblin.prototype, {
  // Construtor
  constructor: { value: GoblinCrossbowman }
} );
