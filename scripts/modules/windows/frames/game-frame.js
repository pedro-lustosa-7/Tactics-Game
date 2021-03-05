// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameFrame = function ( config ) {
  // Iniciação de propriedades
  GameFrame.init( this );

  // Identificadores
  var [ name, parent, substitute ] = [ config.name, config.parent, config.substitute ],
      y = config.y ?? substitute.y ?? 0,
      height = config.height ?? substitute.height;

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( name && parent && height );

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, substituto
  for( let configName of [ 'name', 'substitute' ] ) this[ configName ] = config[ configName ] || this[ configName ];

  /// Tipo

  //// Para molduras em róis
  if( parent instanceof m.Pool ) this.type = 'poolFrame'

  //// Para molduras em campos
  else if( parent instanceof m.Field ) this.type = 'fieldFrame';

  /// Posição vertical
  this.y = y;

  /// Atividade
  if( this.name == '1' ) this.isActive = true;

  // Configurações da moldura

  /// Geração
  this.lineStyle( 1, 0xFFFFFF, 1, 0 );
  this.beginFill( 0x000000 );
  this.drawRect( 0, 0, parent.width, height );
  this.endFill();

  /// Oculta moldura caso seu substituto esteja visível
  if( this.substitute?.visible ) this.visible = false;

  /// Inseri moldura na tela
  parent.addChild( this );
}

/// Propriedades do construtor
Object.defineProperties( GameFrame, {
  // Iniciação de propriedades
  init: {
    value: function ( frame ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( frame instanceof GameFrame );

      // Atribuição de propriedades iniciais

      /// Nome
      frame.name = '';

      /// Tipo
      frame.type = 'defaultFrame';

      /// Elemento a aparacer no lugar da moldura, caso ela esteja oculta
      frame.substitute = null;

      /// Indica se moldura está ativa
      frame.isActive = false;

      /// Exibe moldura
      frame.show = function () {
        // Oculta elemento substituto da moldura, se aplicável
        if( this.substitute ) this.substitute.visible = false;

        // Exibe moldura
        this.visible = true;
      }

      /// Oculta moldura
      frame.hide = function () {
        // Oculta moldura
        this.visible = false;

        // Exibe elemento substituto da moldura, se aplicável
        if( this.substitute ) this.substitute.visible = true;
      }

      /// Passa conteúdo a ser exibido pela moldura
      frame.showContent = function ( card ) {
        //debugger;
        // Identificadores
        var cardBody = card.body.make.call( {}, m.Card.sizes[ this.type ].width, m.Card.sizes[ this.type ].height, true ),
            cardContent = card.content;

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( card instanceof m.Card );

        // Remoção do conteúdo existente na moldura
        this.removeChildren();

        // Inserção do novo conteúdo na moldura

        /// Imagem da carta
        this.addChild( cardBody.front );
        cardBody.front.position.set( this.width * .015, this.height * .5 - cardBody.front.height * .5 );

        window.cardBody = cardBody;
      }
    }
  },
  // Transfere conteúdo passado para sua exibição pela moldura ativa
  showContent: {
    value: function () {
      // Captura moldura ativa
      var activeFrame = m.GameScreen.current.frames?.find( frame => frame.isActive );

      // Exibe conteúdo
      return activeFrame?.showContent( this ) ?? false;
    }
  }
} );

/// Propriedades do protótipo
GameFrame.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: GameFrame }
} );
