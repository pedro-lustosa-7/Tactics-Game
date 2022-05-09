// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeSpearman = function ( config = {} ) {
  // Iniciação de propriedades
  GnomeSpearman.init( this );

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
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 1, 'spear' );

        // Armas
        this.equip( new m.WeaponHalberd( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'spear' );

        // Armas
        this.equip( new m.WeaponHalberd( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentScaleArmor( { size: 'small' } ) );
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'spear' );

        // Armas
        this.equip( new m.WeaponHalberd( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentScaleArmor( { size: 'small' } ) );
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'spear' );

        // Armas
        this.equip( new m.WeaponHalberd( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentScaleArmor( { size: 'small' } ) );
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GnomeSpearman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Gnome.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof GnomeSpearman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Lanceiros costumam ser os únicos lutadores próximos da linha de defesa de sociedades gnomas. Como lá, porém, guerras são raras, normalmente apenas uma ínfima parcela desses combatentes é experiente.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'spearman';
  }

  // Ordem inicial das variações desta carta na grade
  GnomeSpearman.gridOrder = m.data.cards.creatures.push( GnomeSpearman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
GnomeSpearman.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeSpearman }
} );
