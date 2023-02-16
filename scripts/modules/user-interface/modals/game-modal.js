// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameModal = function ( config = {} ) {
  // Identificadores
  var { name, contentWidth = 516, padding: modalPadding = 12, text: modalText, component: modalComponent } = config,
      bodyMarginBottom = 12;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( ( name || this.name ) && [ name, this.name ].every( value => !value || typeof value == 'string' ) );
    m.oAssert( [ contentWidth, modalPadding ].every( value => value > 0 ) );
    m.oAssert( ( modalText || modalComponent ) && !( modalText && modalComponent ) );
    m.oAssert( !modalText || typeof modalText == 'string' );
    m.oAssert( !modalComponent || modalComponent instanceof PIXI.DisplayObject );
  }

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do nome da modal
  if( name ) this.name = name.endsWith( '-modal' ) ? name : name + '-modal';

  /// Para caso tenha sido passado um conteúdo textual
  if( modalText ) {
    // Atribuição do texto de bitmap
    this.content.body = new PIXI.BitmapText(
      modalText, { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16, align: 'center', maxWidth: contentWidth }
    );
  }

  /// Para caso tenha sido passado um componente
  else if( modalComponent ) {
    // Atribuição do componente
    this.content.body = modalComponent;

    // Caso largura do componente seja maior que largura passada para o conteúdo da modal, ajusta esta para que equivala àquela
    contentWidth = Math.max( contentWidth, modalComponent.width );
  }

  /// Inserção dos elementos da modal
  this.addChild( this.content.body, this.content.inputsSet );

  /// Renderização da modal
  this.draw( contentWidth + modalPadding * 2, this.content.body.height + this.content.inputsSet.height + bodyMarginBottom + modalPadding * 2 );

  /// Posicionamentos

  //// Do corpo do conteúdo da modal
  this.content.body.position.set( this.width * .5 - this.content.body.width * .5, modalPadding );

  //// Do conjunto de operadores
  this.content.inputsSet.y = this.height - this.content.inputsSet.height - modalPadding;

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
      this.beginFill( m.data.colors.semiblack3 );

      /// Confecção
      this.drawRoundedRect( 0, 0, width, height, 10 );

      /// Finalização
      this.endFill();
    }

    /// Inseri modal no canvas
    gameModal.insert = function () {
      // Não executa função caso uma modal já esteja no canvas
      if( m.app.pixi.stage.children.some( child => child instanceof GameModal ) ) return false;

      // Caso exista uma partida em andamento, suspende seu fluxo, para quando ainda não estiver suspenso
      m.GameMatch.current?.flow.suspend();

      // Para caso esteja visível, oculta barra de notificações
      m.noticeBar.hide();

      // Tratamento da tela
      adjustScreen: {
        // Apenas executa bloco caso a tela ainda não esteja tratada
        if( m.app.pixi.stage.children.some( child => child.name == 'insert-modal-sprite' ) ) break adjustScreen;

        // Identificadores
        let blurFilter = new PIXI.filters.BlurFilter(),
            extractor = m.app.pixi.renderer.plugins.extract,
            screenSprite = null;

        // Adiciona filtro de desfoque à tela atual
        m.GameScreen.current.filters.push( blurFilter );

        // Gera sprite a partir da imagem atual da tela
        screenSprite = PIXI.Sprite.from( extractor.image( m.GameScreen.current, 'image/jpeg' ).src );

        // Nomeia sprite da tela
        screenSprite.name = 'insert-modal-sprite';

        // Adiciona ao canvas sprite
        m.app.pixi.stage.addChild( screenSprite );

        // Oculta tela
        m.GameScreen.current.visible = false;

        // Remove filtro de desfoque da tela
        m.GameScreen.current.filters.splice( m.GameScreen.current.filters.indexOf( blurFilter ), 1 ).pop().destroy( { children: true } );
      }

      // Adiciona ao canvas modal
      m.app.pixi.stage.addChild( this );

      // Retorna modal
      return this;
    }

    /// Remove modal do canvas
    gameModal.remove = function () {
      // Não executa função caso modal alvo não esteja no canvas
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

    /// Corpo do conteúdo
    content.body = null;

    /// Conjunto de operadores
    content.inputsSet = new PIXI.Container();

    // Atribuição de propriedades de 'content.inputsSet'
    let inputsSet = content.inputsSet;

    /// Monta botão para conjunto de operadores
    inputsSet.buildButton = function ( buttonText, buttonColor, buttonWidth = 0 ) {
      // Identificadores
      var button = new PIXI.Graphics(),
          textStyle = {
            fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19, maxWidth: buttonWidth || 516
          },
          buttonBitmap = button.bitmap = button.addChild( new PIXI.BitmapText( buttonText, textStyle ) );

      // Configurações do botão

      /// Medidas
      [ button.paddingX, button.paddingY, button.roundedCorners ] = [ 30, 4, 10 ];

      /// Método para renderização
      button.draw = function ( color = buttonColor, width = buttonWidth ) {
        // Renderiza o botão

        /// Limpa renderização atual
        button.clear();

        /// Preenchimento
        button.beginFill( color );

        /// Confecção
        button.drawRoundedRect( 0, 0, ( width || button.width ) + button.paddingX, button.height + button.paddingY, button.roundedCorners );

        /// Finalização
        button.endFill();
      }

      // Renderização do botão
      button.draw();

      // Posicionamento do texto
      buttonBitmap.position.set( button.width * .5 - buttonBitmap.width * .5, button.height * .5 - buttonBitmap.height * .5 );

      // Interatividade
      button.buttonMode = button.interactive = true;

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
