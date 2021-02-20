// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const CardSlot = function ( config ) {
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

  // Largura, altura
  this.width = environment.slotWidth;
  this.height = environment.slotHeight;

  /// Plano de fundo
  this.background = this.background();
  for( let size of [ 'width', 'height' ] ) this.background[ size ] = this[ size ];

  /// Aparência
  style ? this.toStyle( style ) : this.hide();

  /// Vinculatividade
  if( environment == m.Field ) Object.oAssign( this, m.attacher );
}

/// Propriedades do protótipo
CardSlot.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: {
    value: CardSlot
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Dono
  owner: {
    value: '', writable: true, enumerable: true
  },
  // Paridade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Largura
  width: {
    value: 0, writable: true, enumerable: true
  },
  // Altura
  height: {
    value: 0, writable: true, enumerable: true
  },
  // Plano de fundo
  background: {
    value: () => new PIXI.Sprite( PIXI.utils.TextureCache[ 'cards-slot-body' ] ), writable: true, enumerable: true
  },
  // Muda aparência da casa para que marque a atividade de sua carta
  toStyle: {
    value: function ( style ) {
      // Validação
      if( m.gameWindow.developmentEnv ) [ 'active', 'suspended', 'withdrawn', 'ended', 'empty' ].includes( style );

      // Define borda de casa e face visível de sua carta
      this.card?.removeChild( this.card.body.back );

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

      // Renderiza corpo de casa
      this.drawRect( 0, 0, this.width, this.height );
      this.addChildAt( this.background, 0 );

      // Retorna casa
      return this;
    },
    enumerable: true
  },
  // Deixa casa sem aparência
  hide: {
    value: function () {
      // Remove aparência de casa
      this.lineStyle( 0 );
      this.drawRect( 0, 0, this.width, this.height );
      this.removeChild( this.background );

      // Retorna casa
      return this;
    },
    enumerable: true
  }
} );
