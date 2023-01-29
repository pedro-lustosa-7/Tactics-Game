// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanSlingman = function ( config = {} ) {
  // Iniciação de propriedades
  HumanSlingman.init( this );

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
        fighting.increase( 2, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling() );
        this.equip( new m.WeaponSmoothClub() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 4, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling() );
        this.equip( new m.WeaponFlangedMace() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 5, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling() );
        this.equip( new m.WeaponFlangedMace() );

        // Trajes
        this.equip( new m.GarmentScaleArmor() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 7, 'sling' );
        fighting.increase( 1, 'mace' );

        // Armas
        this.equip( new m.WeaponDefaultSling() );
        this.equip( new m.WeaponFlangedMace() );

        // Trajes
        this.equip( new m.GarmentScaleArmor() );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  HumanSlingman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Human.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof HumanSlingman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'slingman';
  }

  // Ordem inicial das variações desta carta na grade
  HumanSlingman.gridOrder = m.data.cards.creatures.push( HumanSlingman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
HumanSlingman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanSlingman }
} );
