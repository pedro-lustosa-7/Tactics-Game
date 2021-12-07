// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameModal = function ( config = {} ) {
  // Identificadores
  var { width: modalWidth = 540, margin: modalMargin = 12, text: modalText } = config,
      textMarginBottom = 20;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name );
    m.oAssert( typeof modalText == 'string' );
  }

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do texto de bitmap
  this.content.bitmap = new PIXI.BitmapText(
    modalText, { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16, maxWidth: modalWidth - modalMargin * 2 }
  );

  /// Inserção na modal de seu conteúdo
  this.addChild( this.content.bitmap, this.content.inputsSet );

  /// Renderização da modal
  this.draw( modalWidth, this.content.bitmap.height + this.content.inputsSet.height + textMarginBottom + modalMargin * 2 );

  /// Posicionamentos

  //// Do texto da modal
  this.content.bitmap.position.set( this.width * .5 - this.content.bitmap.width * .5, modalMargin );

  //// Do conjunto de operadores
  this.content.inputsSet.y = this.height - this.content.inputsSet.height - modalMargin;

  //// Da modal
  this.position.set( m.app.pixi.screen.width * .5 - this.width * .5, m.app.pixi.screen.height * .5 - this.height * .5 );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GameModal.init = function ( gameModal ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( gameModal instanceof GameModal );

    // Atribuição de propriedades iniciais

    /// Nome
    gameModal.name = '';

    /// Conteúdo
    gameModal.content = {};

    /// Renderiza modal
    gameModal.draw = function ( width = this.width, height = this.height ) {
      // Renderização

      /// Limpa renderização atual
      this.clear();

      /// Cor de preenchimento
      this.beginFill( m.data.colors.semiblack1 );

      /// Confecção
      this.drawRoundedRect( 0, 0, width, height, 10 );

      /// Finalização
      this.endFill();
    }

    /// Inseri modal no canvas
    gameModal.insert = function () {
      // Não executa função caso modal já esteja no canvas
      if( m.app.pixi.stage.children.includes( this ) ) return false;

      // Identificadores
      var blurFilter = new PIXI.filters.BlurFilter(),
          extractor = m.app.pixi.renderer.plugins.extract,
          screenSprite = null;

      // Adição do filtro de desfoque à tela atual
      m.GameScreen.current.filters.push( blurFilter );

      // Gera sprite a partir da imagem atual da tela
      screenSprite = PIXI.Sprite.from( extractor.image( m.GameScreen.current, 'image/jpeg' ).src );

      // Nomeia sprite da tela
      screenSprite.name = 'insert-modal-sprite';

      // Adiciona ao canvas sprite e modal
      m.app.pixi.stage.addChild( screenSprite, this );

      // Oculta tela
      m.GameScreen.current.visible = false;

      // Remove filtro de desfoque da tela
      m.GameScreen.current.filters.splice( m.GameScreen.current.filters.indexOf( blurFilter ), 1 ).pop().destroy( { children: true } );
    }

    /// Remove modal do canvas
    gameModal.remove = function () {
      // Não executa função caso modal não esteja no canvas
      if( !m.app.pixi.stage.children.includes( this ) ) return false;

      // Identificadores
      var screenSprite = m.app.pixi.stage.children.find( child => child.name == 'insert-modal-sprite' );

      // Remoção da modal
      m.app.pixi.stage.removeChild( this ).destroy( { children: true } );

      // Revelação da tela
      m.GameScreen.current.visible = true;

      // Remoção do sprite
      m.app.pixi.stage.removeChild( screenSprite ).destroy( { children: true } );
    }

    // Atribuição de propriedades de 'content'
    let content = gameModal.content;

    /// Texto de bitmap
    content.bitmap = null;

    /// Conjunto de operadores
    content.inputsSet = new PIXI.Container();

    // Atribuição de propriedades de 'content.inputsSet'
    let inputsSet = content.inputsSet;

    /// Monta botão para conjunto de operadores
    inputsSet.buildButton = function ( buttonText, buttonColor ) {
      // Identificadores
      var button = new PIXI.Graphics(),
          textStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 },
          buttonBitmap = button.bitmap = button.addChild( new PIXI.BitmapText( buttonText, textStyle ) );

      // Renderização do botão

      /// Preenchimento
      button.beginFill( buttonColor );

      /// Confecção
      button.drawRoundedRect( 0, 0, button.width + 30, button.height + 4, 10 );

      /// Finalização
      button.endFill();

      // Posicionamento do texto
      buttonBitmap.position.set( button.width * .5 - buttonBitmap.width * .5, button.height * .5 - buttonBitmap.height * .5 );

      // Interatividade
      button.buttonMode = button.interactive = true;

      // Adição de evento para remoção da modal
      button.addListener( 'click', gameModal.remove, gameModal );

      // Inseri botão no conjunto de operadores de sua modal
      this.addChild( button );

      // Retorna botão
      return button;
    }
  }
}

/// Propriedades do protótipo
GameModal.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: GameModal }
} );
