// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcSpearman = function ( config = {} ) {
  // Iniciação de propriedades
  OrcSpearman.init( this );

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
  m.Orc.call( this, config );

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
        this.equip( new m.WeaponDefaultSpear() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'spear' );
        fighting.increase( 1, 'bow' );

        // Armas
        this.equip( new m.WeaponDefaultSpear() );
        this.equip( new m.WeaponShortbow() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 3, 'spear' );
        fighting.increase( 2, 'bow' );

        // Armas
        this.equip( new m.WeaponDefaultSpear() );
        this.equip( new m.WeaponDefaultSpear() );
        this.equip( new m.WeaponShortbow() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'spear' );
        fighting.increase( 3, 'bow' );

        // Armas
        this.equip( new m.WeaponDefaultSpear( { grade: 'masterpiece' } ) );
        this.equip( new m.WeaponDefaultSpear() );
        this.equip( new m.WeaponShortbow() );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  OrcSpearman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Orc.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof OrcSpearman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Lanceiros orques costumam ser peritos na caça. Comumente, caçam bestas de grande porte a habitarem as redondezas de seu lar, mas também rastreiam e apresam humanoides inconvenientemente por perto.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'spearman';
  }

  // Ordem inicial das variações desta carta na grade
  OrcSpearman.gridOrder = m.data.cards.creatures.push( OrcSpearman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
OrcSpearman.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: OrcSpearman }
} );
