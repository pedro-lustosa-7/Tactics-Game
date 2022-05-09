// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfSwordman = function ( config = {} ) {
  // Iniciação de propriedades
  ElfSwordman.init( this );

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
  content.title = `${ m.languages.keywords.getRoleName( typeset.role.name ) } ${ m.languages.keywords.getExperienceGrade( grade ) }`;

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
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.WeaponGladius() );
        this.equip( new m.WeaponFalchion() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'sword' );

        // Armas
        this.equip( new m.WeaponGladius() );
        this.equip( new m.WeaponFalchion() );

        // Trajes
        this.equip( new m.GarmentGambeson() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 4, 'sword' );

        // Armas
        this.equip( new m.WeaponBastardSword() );
        this.equip( new m.WeaponBastardSword() );

        // Trajes
        this.equip( new m.GarmentGambeson() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 6, 'sword' );

        // Armas
        this.equip( new m.WeaponBastardSword( { grade: 'masterpiece' } ) );
        this.equip( new m.WeaponBastardSword( { grade: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.GarmentGambeson() );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ElfSwordman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Elf.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof ElfSwordman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Elfos espadeiros costumam ser os patrulheiros e vigias da floresta de sua comunidade. Quando preciso, também são enviados em tarefas locais de escolta, emboscada e afins.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'swordman';
  }

  // Ordem inicial das variações desta carta na grade
  ElfSwordman.gridOrder = m.data.cards.creatures.push( ElfSwordman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
ElfSwordman.prototype = Object.create( m.Elf.prototype, {
  // Construtor
  constructor: { value: ElfSwordman }
} );
