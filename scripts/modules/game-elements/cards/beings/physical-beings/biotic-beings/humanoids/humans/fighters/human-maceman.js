// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanMaceman = function ( config = {} ) {
  // Iniciação de propriedades
  HumanMaceman.init( this );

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
        fighting.increase( 1, 'bludgeon' );
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.WeaponFlangedMace() );
        this.equip( new m.WeaponBuckler() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'bludgeon' );
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.WeaponFlangedMace() );
        this.equip( new m.WeaponBuckler() );

        // Trajes
        this.equip( new m.GarmentBrigandine() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'bludgeon' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.WeaponFlangedMace() );
        this.equip( new m.WeaponRondache() );

        // Trajes
        this.equip( new m.GarmentBrigandine() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'bludgeon' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.WeaponFlangedMace( { grade: 'masterpiece' } ) );
        this.equip( new m.WeaponRondache() );

        // Trajes
        this.equip( new m.GarmentBrigandine() );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  HumanMaceman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Human.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof HumanMaceman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Claveiros humanos enfrentam preferencialmente oponentes que estejam trajando armaduras pesadas, ante as que maças são usadas de forma mais eficaz.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'maceman';
  }

  // Ordem inicial das variações desta carta na grade
  HumanMaceman.gridOrder = m.data.cards.creatures.push( HumanMaceman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
HumanMaceman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanMaceman }
} );
