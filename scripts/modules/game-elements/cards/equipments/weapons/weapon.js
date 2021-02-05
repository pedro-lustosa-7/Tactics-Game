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
    m.oAssert( stats.effectivity.current.attacks.every(
      attack => [ 'name', 'modifier', 'damage', 'penetration', 'recovery', 'range' ].every( value => value in attack )
    ) );
    m.oAssert( stats.effectivity.current.defenses.every(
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
  { let [ attributes, attacks, defenses ] = [ stats.attributes, stats.effectivity.current.attacks, stats.effectivity.current.defenses ],
        modifierMasterpiece = typeset.status == 'masterpiece' ? 1 : 0,
        modifierSize = typeset.size == 'large' ? 3 : typeset.size == 'medium' ? 2 : 1;

    // Atributos
    attributes.increase( 4 * modifierMasterpiece + 10 * ( modifierSize - 1 ), 'health' );

    // Efetividade

    /// Ataques
    for( let attack of attacks ) {
      // Dano
      for( let damageType in attack.damage ) {
        attack.damage[ damageType ] *= modifierSize;

        if( [ 'concussion', 'slashing', 'piercing' ].includes( damageType ) ) attack.damage[ damageType ] += modifierMasterpiece;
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

      // Atribuição de propriedades iniciais

      /// Usa arma
      weapon.use = function( rank = 'primary' ) {
        // Identificadores
        var [ attacher, hands, attacherEffectivity ] = [ this.attacher, this.attacher.hands, this.attacher.content.stats.effectivity ],
            [ wielding, weaponEffectivity ] = [ this.content.typeset.wielding, this.content.stats.effectivity.current ],
            modifierWielding = wielding == 'two-handed' ? 2 : wielding == 'no-handed' ? 0 : 1;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( this.activity == 'active' );
          m.oAssert( [ 'primary', 'secondary' ].includes( rank ) );
        }

        // Não usa arma caso ela já esteja sendo usada
        if( attacherEffectivity.primary.source == this ) return false;

        // Libera mãos para ativação do efeito da arma
        attacherEffectivity[ rank ].source?.disuse();
        if( hands.available - modifierWielding < 0 ) attacherEffectivity.primary.source.disuse();

        // Reajusta efetividade alvo para primária caso não exista nenhum equipamento lá
        if( !attacherEffectivity.primary.source ) rank = 'primary';

        // Reajusta posição de arma ainda usada por alvo para que ela não seja sobrescrita pela nova
        if( rank == 'primary' && attacherEffectivity.primary.source ) attacherEffectivity.secondary = attacherEffectivity.primary;

        // Adiciona arma à efetividade do vinculante
        attacherEffectivity[ rank ] = Object.assign( {}, weaponEffectivity );
        attacherEffectivity[ rank ].source = this;

        // Define efetividade natural de vinculante como sua secundária, se esta não existir
        if( !attacherEffectivity.secondary.attacks ) attacherEffectivity.secondary = Object.assign( {}, attacherEffectivity.natural.current );

        // Atualiza mãos disponíveis do vinculante
        hands.available -= modifierWielding;

        // Retorna efetividade do vinculante
        return attacherEffectivity;
      }

      /// Desusa arma
      weapon.disuse = function() {
        // Identificadores
        var [ attacher, hands, attacherEffectivity ] = [ this.attacher, this.attacher.hands, this.attacher.content.stats.effectivity ],
            wielding = this.content.typeset.wielding,
            modifierWielding = wielding == 'two-handed' ? 2 : wielding == 'no-handed' ? 0 : 1,
            rank = Object.keys( attacherEffectivity ).find( rank => attacherEffectivity[ rank ].source == this );

        // Remove arma de efetividade do vinculante, ou encerra execução da função caso ela não esteja em uso
        switch( rank ) {
          case 'primary':
            attacherEffectivity.primary = attacherEffectivity.secondary;
            attacherEffectivity.secondary = attacherEffectivity.primary.source ? Object.assign( {}, attacherEffectivity.natural.current ) : {};
            break;
          case 'secondary':
            attacherEffectivity.secondary = Object.assign( {}, attacherEffectivity.natural.current );
            break;
          default:
            return false;
        }

        // Atualiza mãos disponíveis do vinculante
        hands.available += modifierWielding;

        // Retorna efetividade do vinculante
        return attacherEffectivity;
      }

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
      typeset.usability = 'dynamic';
    }
  }
} );

/// Propriedades do protótipo
Weapon.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Weapon }
} );
