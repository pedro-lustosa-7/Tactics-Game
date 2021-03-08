// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Garment = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'small', 'medium', 'large' ].includes( typeset.size ) );
  }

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
Object.defineProperties( Garment, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.Equipment.init( garment );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( garment instanceof Garment );

      // Atribuição de propriedades iniciais

      /// Usa traje
      garment.use = function () {
        // Identificadores
        var [ attacher, attacherGarments ] = [ this.attacher, this.attacher.garments ],
            [ garmentWeight, garmentEffectivity ] = [ this.content.typeset.weight, this.content.stats.effectivity.current ];

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( this.activity == 'active' );

        // Encerra função caso traje já esteja sendo usado
        if( Object.keys( attacherGarments ).some( rank => attacherGarments[ rank ].source == this ) ) return false;

        // Identifica se traje alvo é o primário ou secundário
        var rank =
          ( function () {
            if( !attacherGarments.primary.source || garmentWeight == 'heavy' ) return 'primary';

            if( garmentWeight == 'light' ) return 'secondary';

            if( attacherGarments.primary.source.content.typeset.weight == 'light' ) return 'primary';

            return 'secondary';
          } )();

        // Reajusta posição de traje já em alvo para que ele não seja sobrescrito pelo novo
        if( rank == 'primary' && attacherGarments.primary.source ) attacherGarments.secondary = attacherGarments.primary;

        // Vincula traje a trajes usados por vinculante
        attacherGarments[ rank ] = Object.assign( {}, garmentEffectivity );
        attacherGarments[ rank ].source = this;

        // Retorna traje
        return this;
      }

      /// Desusa traje
      garment.disuse = function() {
        // Identificadores
        var [ attacher, attacherGarments ] = [ this.attacher, this.attacher.garments ],
            rank = Object.keys( attacherGarments ).find( rank => attacherGarments[ rank ].source == this );

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( rank );

        // Remove traje de vinculante
        switch( rank ) {
          case 'primary':
            attacherGarments.primary = attacherGarments.secondary;
            attacherGarments.secondary = {};
            break;
          case 'secondary':
            attacherGarments.secondary = {};
        }

        // Retorna traje
        return this;
      }

      // Atribuição de propriedades de 'content'
      let content = garment.content;

      /// Equipagem do equipamento para renderização
      content.displayEquipage = 'Traje';

      // Atribuição de propriedades de 'content.titleIcon'
      let titleIcon = content.titleIcon;

      /// Nome do ícone
      titleIcon.name = 'dummy-icon';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = [ m.Humanoid ];

      /// Uso
      typeset.usage = 'static';

      /// Equipagem
      typeset.equipage = 'garment';
    }
  }
} );

/// Propriedades do protótipo
Garment.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Garment }
} );
