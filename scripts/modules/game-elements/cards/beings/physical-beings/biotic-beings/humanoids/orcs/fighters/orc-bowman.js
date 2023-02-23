// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcBowman = function ( config = {} ) {
  // Iniciação de propriedades
  OrcBowman.init( this );

  // Identificadores
  var { level = 2 } = config,
      { content, content: { typeset, typeset: { role, experience }, stats, stats: { combativeness: { fighting } } } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 1, 2, 3, 4 ].includes( level ) );

  // Configurações pré-superconstrutor

  /// Experiência

  //// Categoria
  experience.grade = ( function () {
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

  //// Nível
  experience.level = level;

  /// Nome
  this.name = `${ typeset.race }-${ experience.grade }-${ role.name }`;

  // Superconstrutor
  m.Orc.call( this, config );

  // Configurações pós-superconstrutor

  /// Combatividade
  switch( experience.level ) {
    // Nível 1
    case 1:
      // Habilidades de luta

      /// Arcos
      fighting.increase( 2, 'bow' );

      // Equipamentos

      /// Arco Longo
      this.equip( new m.WeaponLongbow() );

      // Encerra operação
      break;
    // Nível 2
    case 2:
      // Habilidades de luta

      /// Arcos
      fighting.increase( 3, 'bow' );

      // Equipamentos

      /// Arco Longo
      this.equip( new m.WeaponLongbow() );

      /// Porrete Liso
      this.equip( new m.WeaponSmoothClub() );

      // Encerra operação
      break;
    // Nível 3
    case 3:
      // Habilidades de luta

      /// Arcos
      fighting.increase( 4, 'bow' );

      // Equipamentos

      /// Arco Longo
      this.equip( new m.WeaponLongbow() );

      /// Porrete Liso
      this.equip( new m.WeaponSmoothClub() );

      // Encerra operação
      break;
    // Nível 4
    case 4:
      // Habilidades de luta

      /// Arcos
      fighting.increase( 5, 'bow' );

      // Equipamentos

      /// Arco Longo
      this.equip( new m.WeaponLongbow( { grade: 'masterpiece' } ) );

      /// Porrete Liso
      this.equip( new m.WeaponSmoothClub() );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  OrcBowman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Orc.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof OrcBowman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'bowman';
  }

  // Ordem inicial das variações desta carta na grade
  OrcBowman.gridOrder = m.data.cards.creatures.push( OrcBowman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
OrcBowman.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: OrcBowman }
} );
