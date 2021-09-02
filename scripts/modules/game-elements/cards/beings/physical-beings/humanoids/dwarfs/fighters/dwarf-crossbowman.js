// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const DwarfCrossbowman = function ( config ) {
  // Iniciação de propriedades
  DwarfCrossbowman.init( this );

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
        fighting.increase( 1, 'crossbow' );
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneCrossbow() );
        this.equip( new m.MundaneGladius() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'crossbow' );
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneCrossbow() );
        this.equip( new m.MundaneGladius() );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.Crossbow ).equip( new m.Pitch() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'crossbow' );
        fighting.increase( 4, 'sword' );

        // Armas
        this.equip( new m.MundaneCrossbow() );
        this.equip( new m.MundaneGladius() );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.Crossbow ).equip( new m.Pitch() );

        // Trajes
        this.equip( new m.MundaneBrigandine() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'crossbow' );
        fighting.increase( 4, 'sword' );

        // Armas
        this.equip( new m.MundaneCrossbow( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneGladius() );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.Crossbow ).equip( new m.Pitch() );

        // Trajes
        this.equip( new m.MundaneBrigandine() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( DwarfCrossbowman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Dwarf.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof DwarfCrossbowman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Bestas, armas da superfície recentemente incorporadas ao subterrâneo, são lá malquistas por grande parte dos anões, em função de abalarem os costumes de guerra vigentes.';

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
DwarfCrossbowman.prototype = Object.create( m.Dwarf.prototype, {
  // Construtor
  constructor: { value: DwarfCrossbowman }
} );
