// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanAxeman = function ( config = {} ) {
  // Iniciação de propriedades
  HumanAxeman.init( this );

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
        fighting.increase( 1, 'axe' );

        // Armas
        this.equip( new m.WeaponPollaxe() );

        // Trajes
        this.equip( new m.GarmentGambeson() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'axe' );

        // Armas
        this.equip( new m.WeaponPollaxe() );

        // Trajes
        this.equip( new m.GarmentBrigandine() );
        this.equip( new m.GarmentGambeson() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'axe' );

        // Armas
        this.equip( new m.WeaponPollaxe() );

        // Trajes
        this.equip( new m.GarmentPlateArmor() );
        this.equip( new m.GarmentGambeson() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'axe' );
        fighting.increase( 1, 'crossbow' );

        // Armas
        this.equip( new m.WeaponPollaxe( { grade: 'masterpiece' } ) );
        this.equip( new m.WeaponDefaultCrossbow() );

        // Trajes
        this.equip( new m.GarmentPlateArmor() );
        this.equip( new m.GarmentGambeson() );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  HumanAxeman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Human.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof HumanAxeman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Machadeiros humanos geralmente são nobres versados no manejo da acha. Usam-na comumente em duelos, mas por vezes também a levam para guerras.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'axeman';
  }

  // Ordem inicial das variações desta carta na grade
  HumanAxeman.gridOrder = m.data.cards.creatures.push( HumanAxeman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
HumanAxeman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanAxeman }
} );
