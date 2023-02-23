// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcSpearman = function ( config = {} ) {
  // Iniciação de propriedades
  OrcSpearman.init( this );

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

      /// Lanças
      fighting.increase( 1, 'spear' );

      // Equipamentos

      /// Lança
      this.equip( new m.WeaponDefaultSpear() );

      // Encerra operação
      break;
    // Nível 2
    case 2:
      // Habilidades de luta

      /// Lanças
      fighting.increase( 2, 'spear' );

      /// Arcos
      fighting.increase( 1, 'bow' );

      // Equipamentos

      /// Lança
      this.equip( new m.WeaponDefaultSpear() );

      /// Arco Curto
      this.equip( new m.WeaponShortbow() );

      // Encerra operação
      break;
    // Nível 3
    case 3:
      // Habilidades de luta

      /// Lanças
      fighting.increase( 3, 'spear' );

      /// Arcos
      fighting.increase( 2, 'bow' );

      // Equipamentos

      /// Lança
      this.equip( new m.WeaponDefaultSpear() );

      /// Lança
      this.equip( new m.WeaponDefaultSpear() );

      /// Arco Curto
      this.equip( new m.WeaponShortbow() );

      // Encerra operação
      break;
    // Nível 4
    case 4:
      // Habilidades de luta

      /// Lanças
      fighting.increase( 4, 'spear' );

      /// Arcos
      fighting.increase( 3, 'bow' );

      // Equipamentos

      /// Lança
      this.equip( new m.WeaponDefaultSpear( { grade: 'masterpiece' } ) );

      /// Lança
      this.equip( new m.WeaponDefaultSpear() );

      /// Arco Curto
      this.equip( new m.WeaponShortbow() );
  }
}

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
