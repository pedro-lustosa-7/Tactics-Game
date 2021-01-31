// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Armor = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let resistances = stats.effectivity.current.resistances,
        modifierSize = typeset.size == 'large' ? 3 : typeset.size == 'medium' ? 2 : 1;

    // Efetividade

    /// Resistências
    for( let resistance in resistances ) resistances[resistance] *= modifierSize;
  }

  // Superconstrutor
  m.Equipment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Armor, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.Equipment.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof Armor );

      // Atribuição de propriedades iniciais

      /// Ativa efeito de armadura
      armor.use = function () {
        // Identificadores
        var [ attacher, attacherArmors ] = [ this.attacher, this.attacher.armors ],
            [ armorWeight, armorEffectivity ] = [ this.content.typeset.weight, this.content.stats.effectivity.current ];

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( this.activity == 'active' );

        // Não ativa efeito caso ele já esteja ativado
        if( Object.keys( attacherArmors ).some( rank => attacherArmors[ rank ].source == this ) ) return false;

        // Identifica se armadura alvo é a primária ou secundária
        var rank =
          ( function () {
            if( !attacherArmors.primary.source || armorWeight == 'heavy' ) return 'primary';

            if( armorWeight == 'light' ) return 'secondary';

            if( attacherArmors.primary.source.content.typeset.weight == 'light' ) return 'primary';

            return 'secondary';
          } )();

        // Reajusta posição de armadura já em alvo para que ela não seja sobrescrita pela nova
        if( rank == 'primary' && attacherArmors.primary.source ) attacherArmors.secondary = attacherArmors.primary;

        // Ativa efeito de armadura em vinculante
        attacherArmors[ rank ] = Object.assign( {}, armorEffectivity );
        attacherArmors[ rank ].source = this;

        // Retorna armaduras do vinculante
        return attacherArmors;
      }

      /// Desativa efeito de armadura
      armor.disuse = function() {
        // Identificadores
        var [ attacher, attacherArmors ] = [ this.attacher, this.attacher.armors ],
            rank = Object.keys( attacherArmors ).find( rank => attacherArmors[ rank ].source == this );

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( rank );

        // Remove armadura de vinculante
        switch( rank ) {
          case 'primary':
            attacherArmors.primary = attacherArmors.secondary;
            attacherArmors.secondary = {};
            break;
          case 'secondary':
            attacherArmors.secondary = {};
        }

        // Retorna armaduras do vinculante
        return attacherArmors;
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = armor.content.typeset;

      /// Uso
      typeset.usage = 'armor';

      /// Vinculamento
      typeset.attachability = [ m.Humanoid ];

      /// Vigência
      typeset.availability = 'static';
    }
  }
} );

/// Propriedades do protótipo
Armor.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Armor }
} );
