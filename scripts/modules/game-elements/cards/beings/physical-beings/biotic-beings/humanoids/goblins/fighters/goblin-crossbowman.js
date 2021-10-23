// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GoblinCrossbowman = function ( config ) {
  // Iniciação de propriedades
  GoblinCrossbowman.init( this );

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
  m.Goblin.call( this, config );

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
        this.equip( new m.MundaneCrossbow( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'crossbow' );

        // Armas
        this.equip( new m.MundaneCrossbow( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'crossbow' );

        // Armas
        this.equip( new m.MundaneCrossbow( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'crossbow' );

        // Armas
        this.equip( new m.MundaneCrossbow( { size: 'small' } ) );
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
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof GoblinCrossbowman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Goblines têm uma visão ruim, pelo que se sentem desconfortáveis usando armas de disparo. Mas, para terem maior utilidade em batalhas, quando oportuno maltas costumam armar suas fêmeas com bestas.';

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
GoblinCrossbowman.prototype = Object.create( m.Goblin.prototype, {
  // Construtor
  constructor: { value: GoblinCrossbowman }
} );
