// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const DwarfSwordsman = function ( config = {} ) {
  // Iniciação de propriedades
  DwarfSwordsman.init( this );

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
        fighting.increase( 3, 'sword' );

        // Armas
        this.equip( new m.WeaponGladius() );
        this.equip( new m.WeaponScutum() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'sword' );
        fighting.increase( 2, 'shield' );

        // Armas
        this.equip( new m.WeaponGladius( { grade: 'masterpiece' } ) );
        this.equip( new m.WeaponScutum() );

        // Trajes
        this.equip( new m.GarmentScaleArmor() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 5, 'sword' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.WeaponGladius( { grade: 'masterpiece' } ) );
        this.equip( new m.WeaponScutum( { grade: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.GarmentScaleArmor() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 6, 'sword' );
        fighting.increase( 4, 'shield' );

        // Armas
        this.equip( new m.WeaponGladius( { grade: 'masterpiece' } ) );
        this.equip( new m.WeaponScutum( { grade: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.GarmentScaleArmor() );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  DwarfSwordsman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Dwarf.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof DwarfSwordsman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'swordsman';
  }

  // Ordem inicial das variações desta carta na grade
  DwarfSwordsman.gridOrder = m.data.cards.creatures.push( DwarfSwordsman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
DwarfSwordsman.prototype = Object.create( m.Dwarf.prototype, {
  // Construtor
  constructor: { value: DwarfSwordsman }
} );
