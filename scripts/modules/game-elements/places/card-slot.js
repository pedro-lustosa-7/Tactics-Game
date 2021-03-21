// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const CardSlot = function ( config ) {
  // Iniciação de propriedades
  CardSlot.init( this );

  // Identificadores
  var [ name, owner, environment = m.Field, style ] = [ config.name, config.owner, config.environment, config.style ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( name );
    m.oAssert( owner instanceof m.Player );
  }

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, dono
  for( let configName of [ 'name', 'owner' ] ) this[ configName ] = config[ configName ];

  /// Paridade
  this.parity = owner.parity;

  /// Medidas
  [ this.width, this.height ] = [ environment.slotWidth, environment.slotHeight ];

  // Configurações da casa

  /// Plano de fundo

  //// Medidas
  for( let size of [ 'width', 'height' ] ) this.background[ size ] = this[ size ];

  //// Inserção
  this.addChild( this.background );

  /// Aparência
  style ? this.toStyle( style ) : this.hide();

  /// Vinculatividade
  if( environment == m.Field ) Object.oAssign( this, m.attachable );
}

/// Propriedades do construtor
Object.defineProperties( CardSlot, {
  // Iniciação de propriedades
  init: {
    value: function ( slot ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( slot instanceof CardSlot );

      // Atribuição de propriedades iniciais

      /// Nome
      slot.name = '';

      /// Dono
      slot.owner = null;

      /// Paridade
      slot.parity = '';

      /// Plano de fundo
      slot.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'cards-slot-body' ] );

      /// Muda aparência da casa para que marque a atividade de sua carta
      slot.toStyle = function ( style ) {
        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( [ 'active', 'suspended', 'withdrawn', 'ended', 'empty' ].includes( style ) );

        // Remoção de elementos

        /// Verso da carta de casa
        this.card?.removeChild( this.card.body.back );

        /// Bordas da casa
        this.clear();

        // Redefinição das bordas da casa e da face visível de sua carta
        switch( style ) {
          case 'active':
            this.lineStyle( 1, m.data.colors.green[ 0 ], 1, 1 );
            break;
          case 'suspended':
            this.lineStyle( 1, m.data.colors.blue[ 0 ], 1, 1 );
            break;
          case 'withdrawn':
            this.lineStyle( 1, m.data.colors.red[ 0 ], 1, 1 );
            break;
          case 'ended':
            this.lineStyle( 1, m.data.colors.white[ 0 ], 1, 1 );
            this.card?.addChild( this.card.body.back );
            break;
          case 'empty':
            this.lineStyle( 1, m.data.colors.white[ 0 ], 1, 1 );
        }

        // Renderização das bordas
        this.drawRect( 0, 0, this.width, this.height );

        // Revelação do plano de fundo
        this.background.visible = true;

        // Retorna casa
        return this;
      }

      /// Deixa casa sem aparência
      slot.hide = function () {
        // Remoção das bordas
        this.clear();

        // Ocultamento do plano de fundo
        this.background.visible = false;

        // Retorna casa
        return this;
      }
    }
  }
} );

/// Propriedades do protótipo
CardSlot.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: CardSlot },
  // Largura
  width: {
    value: 0, writable: true, enumerable: true
  },
  // Altura
  height: {
    value: 0, writable: true, enumerable: true
  }
} );
