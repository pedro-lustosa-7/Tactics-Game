// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Weapon = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert(
      [ 'sword', 'club', 'axe', 'spear', 'shield',
        'sling', 'bow', 'crossbow'
      ].includes( typeset.role.name )
    );
    m.oAssert( [ 'one-handed', 'two-handed', 'multi-handed' ].includes( typeset.wielding ) );
    m.oAssert( stats.effectivity.attacks.every(
      attack => [ 'name', 'modifier', 'damage', 'recovery', 'range' ].every( value => value in attack )
    ) );
    m.oAssert( stats.effectivity.defenses.every(
      defense => [ 'name', 'modifier', 'recovery' ].every( value => value in defense )
    ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let role = typeset.role;

    // Tipo da função
    role.type =
      ( function () {
        switch( role.name ) {
          case 'sword':
          case 'club':
          case 'axe':
          case 'spear':
          case 'shield':
            return 'melee';
          case 'sling':
          case 'bow':
          case 'crossbow':
            return 'ranged';
        }
      } )();
  }

  //// Estatísticas
  { let [ attributes, attacks, defenses ] = [ stats.attributes, stats.effectivity.attacks, stats.effectivity.defenses ],
        modifierMasterpiece = typeset.status == 'masterpiece' ? 1 : 0,
        modifierSize = typeset.size == 'large' ? 3 : typeset.size == 'medium' ? 2 : 1;

    // Atributos
    attributes.increase( 4 * modifierMasterpiece + 8 * ( modifierSize - 1 ), 'health' );

    // Efetividade

    /// Ataques
    for( let attack of attacks ) {
      // Dano
      for( let damageType in attack.damage ) {
        let damageModifier = [ 'concussion', 'slashing', 'piercing' ].includes( damageType ) ? modifierMasterpiece : 0;

        attack.damage[ damageType ] = ( attack.damage[ damageType ] + damageModifier ) * modifierSize;
      }
      // Recuperação
      attack.recovery += modifierMasterpiece;

      // Alcance
      let digitIndex = attack.range.search( /\d/ );
      attack.range = attack.range.slice( 0, digitIndex ) + ( Number( attack.range.slice( digitIndex ) ) + modifierSize );
    }

    /// Defesas
    if( modifierMasterpiece ) for( let defense of defenses ) defense.recovery += modifierMasterpiece;
  }

  // Superconstrutor
  m.Equipment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Weapon, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Equipment.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Weapon );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Função
      typeset.role = {};

      /// Empunhadura
      typeset.wielding = '',

      /// Uso
      typeset.usage = 'weapon';

      /// Vinculamento
      typeset.attachability = [ m.Humanoid ];

      /// Vigência
      typeset.availability = 'dynamic';

      // Atribuição de propriedades de 'content.stats.effectivity'
      let effectivity = weapon.content.stats.effectivity;

      /// Ataques
      effectivity.attacks = [];

      /// Defesas
      effectivity.defenses = [];

      /// Resistências
      effectivity.resistances = {};
    }
  }
} );

/// Propriedades do protótipo
Weapon.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Weapon }
} );
