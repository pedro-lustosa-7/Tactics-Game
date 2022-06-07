// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const GameMenu = function ( config = {} ) {
  // Identificadores
  var { name, options = {}, styleData = {} } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( name || this.name );
    m.oAssert( Object.values( options ).length );
    m.oAssert( Object.values( options ).every( option => typeof option.text == 'string' ) );
    m.oAssert( Object.values( options ).every( option =>
      typeof option.action == 'function' || !option.action && !option.isToKeepAfterAction && option.subMenu instanceof m.GameMenu
    ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do nome da modal
  if( name ) this.name = name.endsWith( '-menu' ) ? name : name + '-menu';

  /// Ajusta configurações gerais do estilo do menu, se aplicável
  for( let key in styleData ) this.styleData[ key ] &&= styleData[ key ];

  /// Ajusta configuração de estilo de largura do conteúdo do menu, se aplicável
  if( styleData.menuContentWidth ) this.styleData.menuContentWidth = styleData.menuContentWidth;

  /// Conteúdo do menu
  menuContent: {
    // Iteração pelas opções do menu
    for( let option in options ) {
      // Atribuição da opção alvo
      let currentOption = this.options[ option ] = this.addChild( new PIXI.Graphics() );

      // Atribuição do texto da opção
      currentOption.bitmap = currentOption.addChild( new PIXI.BitmapText( options[ option ].text, this.styleData.optionsText ) );

      // Identifica se opção está destacada
      currentOption.isHighlighted = false;
    }
  }

  /// Formatação do menu
  menuStyle: {
    // Identificadores
    let options = Object.values( this.options ),
        menuContentWidth = this.styleData.menuContentWidth ||= options.reduce(
          ( accumulator, current ) => accumulator.width < current.width ? current : accumulator
        ).width;

    // Itera por opções do menu
    for( let i = 0, previousOption; i < options.length; i++, previousOption = options[ i - 1 ] ) {
      // Renderiza opção alvo
      this.drawOption( options[ i ], false, menuContentWidth );

      // Posiciona verticalmente opção alvo
      options[ i ].y = previousOption ? previousOption.y + previousOption.height : 0;
    }
  }

  /// Interatividade do menu
  menuInteraction: {
    // Iteração pelas opções do menu
    for( let option in options ) {
      // Identificadores
      let currentOption = this.options[ option ];

      // Define opção como interativa
      currentOption.buttonMode = currentOption.interactive = true;

      // Eventos

      /// Para caso opção tenha uma ação vinculada
      if( options[ option ].action ) {
        // Executa ação passada
        currentOption.addListener( 'click', options[ option ].action );

        // Se não explicitado o contrário, oculta menu após execução de sua ação
        if( !options[ option ].isToKeepAfterAction )
          currentOption.addListener( 'click', function () {
            // Oculta menu
            this.visible = false;

            // Desfaz destaque de sua opção
            this.drawOption( currentOption );
          }, this );

        // Para emissão de som ao clicar na opção alvo
        currentOption.addListener( 'click', GameMenu.playOptionClickSound, this );
      }

      /// Para destacar opção alvo, ao pairar cursor sobre ela
      currentOption.addListener( 'mouseover', () => this.drawOption( currentOption, true ), this );

      /// Para retirar destaque da opção alvo
      currentOption.addListener( 'mouseout', () => this.drawOption( currentOption ), this );
    }
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GameMenu.init = function ( menu ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( menu instanceof GameMenu );

    // Atribuição de propriedades iniciais

    /// Nome
    menu.name = '';

    /// Opções
    menu.options = {};

    /// Dados de estilo
    menu.styleData = {};

    /// Renderiza todo o menu
    menu.draw = function () {
      // Renderiza opções do menu
      for( let option in this.options ) this.drawOption( options[ option ] );
    }

    /// Renderiza uma opção do menu
    menu.drawOption = function ( targetOption, toHighlight = false, contentWidth = this.styleData.menuContentWidth ) {
      // Identificadores
      var { optionPaddingX, optionPaddingY, optionDefaultBackgroundColor, optionHighlightedBackgroundColor } = this.styleData,
          backgroundColor = toHighlight ? optionHighlightedBackgroundColor : optionDefaultBackgroundColor,
          optionText = targetOption.bitmap;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( Object.values( this.options ).includes( targetOption ) );

      // Limpa renderização atual
      targetOption.clear();

      // Define novas medidas da opção
      let [ optionWidth, optionHeight ] = [ contentWidth + optionPaddingX, targetOption.height + optionPaddingY ];

      // Renderiza opção

      /// Confecção
      targetOption.beginFill( backgroundColor );

      /// Corporificação
      targetOption.drawRect( 0, 0, optionWidth, optionHeight );

      /// Encerramento
      targetOption.endFill();

      // Identifica se opção está destacada
      targetOption.isHighlighted = toHighlight;

      // Ajusta cor de seu texto
      optionText.tint = m.data.colors.contrastWith( backgroundColor );

      // Posiciona seu texto
      optionText.position.set( targetOption.width * .5 - optionText.width * .5, targetOption.height * .5 - optionText.height * .5 );

      // Retorna opção
      return targetOption;
    }
  }
}

/// Propriedades do protótipo
GameMenu.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: GameMenu }
} );

// Métodos não configuráveis de 'GameMenu'
Object.defineProperties( GameMenu, {
  // Emite som ao clicar em uma opção do menu
  playOptionClickSound: {
    value: function () {
      // Emite som em função da visibilidade do menu
      return this.visible ? m.assets.audios.soundEffects[ 'click-deny' ].play() : m.assets.audios.soundEffects[ 'click-next' ].play();
    }
  }
} );
