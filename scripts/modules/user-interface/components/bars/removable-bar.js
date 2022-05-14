// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const RemovableBar = function ( config = {} ) {
  // Iniciação de propriedades
  RemovableBar.init( this );

  // Identificadores
  var { name, barText, cancelAction } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( typeof barText == 'string' && barText );
    m.oAssert( typeof cancelAction == 'function' );
  }

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do nome
  if( name ) this.name = name.endsWith( '-' + this.name ) ? name : name + '-' + this.name;

  /// Montagem da barra
  barBuilding: {
    // Identificadores
    let barTextStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16 },
        bitmap = this.bitmap = new PIXI.BitmapText( 'Escolhe o alvo da operação', barTextStyle ),
        cancelButton = this.cancelButton = new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.buttons.cancelButton ] );

    // Inserção dos componentes
    this.addChild( bitmap, cancelButton );

    // Configurações do botão de cancelar

    /// Redimensionamento
    cancelButton.oScaleByGreaterSize( 16 );

    /// Interatividade
    cancelButton.buttonMode = cancelButton.interactive = true;

    /// Texto suspenso
    cancelButton.hoverText = 'Cancelar';

    /// Nome do texto suspenso
    cancelButton.hoverTextName = 'removable-bar-hover-text';

    /// Eventos

    //// Para exibição do texto suspenso do botão de cancelar
    cancelButton.addListener( 'mouseover', m.app.showHoverText );

    //// Para emissão do som de clique
    cancelButton.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

    //// Para remoção da barra
    cancelButton.addListener( 'click', this.remove.bind( this ) );

    //// Para execução da ação passada
    cancelButton.addListener( 'click', cancelAction );
  }

  /// Renderização da barra
  this.draw();

  /// Inserção da barra na tela
  m.GameScreen.current.addChild( this );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  RemovableBar.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof RemovableBar );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'removable-bar';

    /// Texto
    component.bitmap = null;

    /// Botão de cancelar
    component.cancelButton = null;

    /// Renderiza barra
    component.draw = function() {
      // Identificadores
      var { bitmap, cancelButton } = this,
          [ paddingX, paddingY ] = [ 8, 4 ],
          componentsMargin = 6,
          barWidth = this.bitmap.width + this.cancelButton.width + componentsMargin + paddingX * 2,
          barHeight = Math.max( this.bitmap.height, this.cancelButton.height ) + paddingY * 2;

      // Renderização do cabeçalho

      /// Confecção
      this.beginFill( m.data.colors.semiblack4 );

      /// Corporificação
      this.drawRoundedRect( 0, 0, barWidth, barHeight, 10 );

      /// Encerramento
      this.endFill();

      // Posicionamentos

      /// Do texto
      bitmap.position.set( paddingX, this.height * .5 - bitmap.height * .5 );

      /// Do botão de cancelar
      cancelButton.position.set( bitmap.x + bitmap.width + componentsMargin, this.height * .5 - cancelButton.height * .5 );

      /// Da barra
      this.position.set( m.app.pixi.screen.width * .5 - this.width * .5, m.GameScreen.current.infoBar.height + 4 );
    }

    /// Remove barra
    component.remove = function() {
      // Identificadores
      var hoverText = m.GameScreen.current.children.find( child => child.name == 'removable-bar-hover-text' );

      // Remove texto suspenso da barra, caso exista
      if( hoverText ) m.app.removeHoverText( hoverText );

      // Remove barra, e a destrói
      m.GameScreen.current.removeChild( this ).destroy( { children: true } );
    }
  }
}

/// Propriedades do protótipo
RemovableBar.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: RemovableBar }
} );
