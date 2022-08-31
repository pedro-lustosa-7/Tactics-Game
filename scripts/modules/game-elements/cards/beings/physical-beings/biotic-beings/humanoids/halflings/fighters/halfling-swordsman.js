// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalflingSwordsman = function ( config = {} ) {
  // Iniciação de propriedades
  HalflingSwordsman.init( this );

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
  m.Halfling.call( this, config );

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
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.WeaponFalchion( { size: 'small' } ) );
        this.equip( new m.WeaponBuckler( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'sword' );
        fighting.increase( 2, 'shield' );

        // Armas
        this.equip( new m.WeaponFalchion( { size: 'small' } ) );
        this.equip( new m.WeaponRondache( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentBrigandine( { size: 'small' } ) );
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 4, 'sword' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.WeaponBastardSword( { size: 'small' } ) );
        this.equip( new m.WeaponRondache( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentBrigandine( { size: 'small' } ) );
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 5, 'sword' );
        fighting.increase( 4, 'shield' );

        // Armas
        this.equip( new m.WeaponBastardSword( { size: 'small' } ) );
        this.equip( new m.WeaponAspis( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentBrigandine( { size: 'small' } ) );
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  HalflingSwordsman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Halfling.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof HalflingSwordsman );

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
  HalflingSwordsman.gridOrder = m.data.cards.creatures.push( HalflingSwordsman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
HalflingSwordsman.prototype = Object.create( m.Halfling.prototype, {
  // Construtor
  constructor: { value: HalflingSwordsman }
} );
