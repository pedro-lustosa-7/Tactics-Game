// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanSwordman = function ( config = {} ) {
  // Iniciação de propriedades
  HumanSwordman.init( this );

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
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.WeaponLongsword() );

        // Trajes
        this.equip( new m.GarmentGambeson() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 4, 'sword' );

        // Armas
        this.equip( new m.WeaponLongsword() );

        // Trajes
        this.equip( new m.GarmentChainMail() );
        this.equip( new m.GarmentGambeson() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 5, 'sword' );

        // Armas
        this.equip( new m.WeaponLongsword() );

        // Trajes
        this.equip( new m.GarmentPlateArmor() );
        this.equip( new m.GarmentGambeson() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 7, 'sword' );

        // Armas
        this.equip( new m.WeaponLongsword( { grade: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.GarmentPlateArmor() );
        this.equip( new m.GarmentGambeson() );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  HumanSwordman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Human.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof HumanSwordman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Espadeiros humanos costumam se dedicar, sobretudo, a duelos. Manuais de duelo, ancorados por uma tradição milenar, ensinam-nos a manejar espadas com apuro.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'swordman';
  }

  // Ordem inicial das variações desta carta na grade
  HumanSwordman.gridOrder = m.data.cards.creatures.push( HumanSwordman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
HumanSwordman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanSwordman }
} );
