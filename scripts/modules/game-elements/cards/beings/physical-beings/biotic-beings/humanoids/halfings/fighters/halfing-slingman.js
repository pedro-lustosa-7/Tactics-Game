// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingSlingman = function ( config = {} ) {
  // Iniciação de propriedades
  HalfingSlingman.init( this );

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
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 3, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling( { size: 'small' } ) );

        // Trajes
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 5, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling( { size: 'small', grade: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 6, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling( { size: 'small', grade: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.GarmentChainMail( { size: 'small' } ) );
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 8, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling( { size: 'small', grade: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.GarmentChainMail( { size: 'small' } ) );
        this.equip( new m.GarmentGambeson( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  HalfingSlingman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Halfing.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof HalfingSlingman );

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
  HalfingSlingman.gridOrder = m.data.cards.creatures.push( HalfingSlingman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
HalfingSlingman.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: HalfingSlingman }
} );
