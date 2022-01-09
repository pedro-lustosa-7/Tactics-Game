// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const DwarfCrossbowman = function ( config = {} ) {
  // Iniciação de propriedades
  DwarfCrossbowman.init( this );

  // Identificadores
  var level = config.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ],
      grade = ( function() {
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
  this.name = `${typeset.race}-${grade}-${typeset.role.name}`;

  /// Conteúdo

  //// Título
  content.title = `${ m.displayTexts.getRoleName( typeset.role.name ) } ${ m.displayTexts.getExperienceGrade( grade ) }`;

  //// Tipagem

  ///// Experiência
  experience: {
    let experience = typeset.experience;

    // Categoria
    experience.grade = grade;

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
        this.equip( new m.WeaponDefaultCrossbow() );
        this.equip( new m.WeaponGladius() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'crossbow' );
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.WeaponDefaultCrossbow() );
        this.equip( new m.WeaponGladius() );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.WeaponDefaultCrossbow ).equip( new m.ImplementPitch() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'crossbow' );
        fighting.increase( 4, 'sword' );

        // Armas
        this.equip( new m.WeaponDefaultCrossbow() );
        this.equip( new m.WeaponGladius() );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.WeaponDefaultCrossbow ).equip( new m.ImplementPitch() );

        // Trajes
        this.equip( new m.GarmentBrigandine() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'crossbow' );
        fighting.increase( 4, 'sword' );

        // Armas
        this.equip( new m.WeaponDefaultCrossbow( { grade: 'masterpiece' } ) );
        this.equip( new m.WeaponGladius() );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.WeaponDefaultCrossbow ).equip( new m.ImplementPitch() );

        // Trajes
        this.equip( new m.GarmentBrigandine() );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  DwarfCrossbowman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Dwarf.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof DwarfCrossbowman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Bestas, armas da superfície recentemente incorporadas ao subterrâneo, são lá malquistas por a maioria dos anões, em função de abalarem os modos de guerra vigentes.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'crossbowman';
  }

  // Ordem inicial das variações desta carta na grade
  DwarfCrossbowman.gridOrder = m.data.cards.creatures.push( DwarfCrossbowman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
DwarfCrossbowman.prototype = Object.create( m.Dwarf.prototype, {
  // Construtor
  constructor: { value: DwarfCrossbowman }
} );
