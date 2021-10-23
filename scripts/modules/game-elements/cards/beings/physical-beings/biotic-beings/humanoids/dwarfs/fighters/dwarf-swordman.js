// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const DwarfSwordman = function ( config ) {
  // Iniciação de propriedades
  DwarfSwordman.init( this );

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
  m.Dwarf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 3, 'sword' );

        // Armas
        this.equip( new m.MundaneGladius() );
        this.equip( new m.MundaneScutum() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'sword' );
        fighting.increase( 2, 'shield' );

        // Armas
        this.equip( new m.MundaneGladius( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneScutum() );

        // Trajes
        this.equip( new m.MundaneScaleArmor() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 5, 'sword' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.MundaneGladius( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneScutum( { status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneScaleArmor() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 6, 'sword' );
        fighting.increase( 4, 'shield' );

        // Armas
        this.equip( new m.MundaneGladius( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneScutum( { status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneScaleArmor() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( DwarfSwordman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Dwarf.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof DwarfSwordman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Outrora, no subterrâneo legionários eram o núcleo de exércitos anões. Por tradição, muitos clãs ainda os empregam em escaramuças e, sobretudo, enquanto guardas de suas Casas e da Lei.';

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
DwarfSwordman.prototype = Object.create( m.Dwarf.prototype, {
  // Construtor
  constructor: { value: DwarfSwordman }
} );
