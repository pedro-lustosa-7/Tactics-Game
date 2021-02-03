// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanSwordman = function ( config ) {
  // Iniciação de propriedades
  HumanSwordman.init( this );

  // Identificadores
  var level = config?.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  var status =
    ( function() {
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
  if( m.gameWindow.developmentEnv ) m.oAssert( [ 1, 2, 3, 4 ].includes( level ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${typeset.race}-${status}-${typeset.role.name}`;

  /// Conteúdo

  //// Título
  content.title = `Espadeiro ${ content.displayStatus( level ) }`;

  //// Tipagem

  ///// Experiência
  { let experience = typeset.experience;

    // Posição
    experience.status = status;

    // Nível
    experience.level = level;
  }

  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ meleeWeapons, rangedWeapons ] = [ this.content.stats.combativeness.fighting.weapons.melee, this.content.stats.combativeness.fighting.weapons.ranged ];

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        meleeWeapons.sword += 2;
        this.equip( new m.MundaneBastardSword(), 'embedded' );
        this.equip( new m.MundaneGambeson(), 'embedded' );
        break;
      case 2:
        meleeWeapons.sword += 4;
        this.equip( new m.MundaneBastardSword(), 'embedded' );
        this.equip( new m.MundaneChainMail(), 'embedded' );
        this.equip( new m.MundaneGambeson(), 'embedded' );
        break;
      case 3:
        meleeWeapons.sword += 6;
        this.equip( new m.MundaneLongsword(), 'embedded' );
        this.equip( new m.MundaneChainMail(), 'embedded' );
        this.equip( new m.MundaneGambeson(), 'embedded' );
        break;
      case 4:
        meleeWeapons.sword += 7;
        this.equip( new m.MundaneLongsword(), 'embedded' );
        this.equip( new m.MundanePlateArmor(), 'embedded' );
        this.equip( new m.MundaneGambeson(), 'embedded' );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanSwordman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanSwordman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'A espada costuma ser um símbolo de prestígio em sociedades humanas.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'swordman';
    }
  }
} );

/// Propriedades do protótipo
HumanSwordman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanSwordman }
} );
