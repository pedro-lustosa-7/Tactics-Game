// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const OptionsMenu = function ( config = {} ) {
  // Iniciação de propriedades
  OptionsMenu.init( this );

  // Identificadores
  var { name, triggers = [], options = {}, styleData = {} } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( triggers.length && triggers.every( trigger => trigger instanceof PIXI.DisplayObject ) );
    m.oAssert( Object.values( options ).length );
    m.oAssert( Object.values( options ).every( option => typeof option.text == 'string' && typeof option.action == 'function' ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do nome
  if( name ) this.name = name.endsWith( '-' + this.name ) ? name : name + '-' + this.name;

  /// Atribuição dos gatilhos de exibição do menu
  this.triggers = triggers;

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

      /// Executa ação passada
      currentOption.addListener( 'click', options[ option ].action );

      /// Se não explicitado o contrário, oculta menu após execução de sua ação
      if( !options[ option ].keepAfterAction )
        currentOption.addListener( 'click', function () {
          // Oculta menu
          this.visible = false;

          // Desfaz destaque de sua opção
          this.drawOption( currentOption );
        }, this );

      // Para emissão de som ao clicar na opção alvo
      currentOption.addListener( 'click', OptionsMenu.playOptionClickSound, this );

      /// Para destacar opção alvo, ao pairar cursor sobre ela
      currentOption.addListener( 'mouseover', () => this.drawOption( currentOption, true ), this );

      /// Para retirar destaque da opção alvo
      currentOption.addListener( 'mouseout', () => this.drawOption( currentOption ), this );
    }

    // Alterna exibição do menu, ao se clicar em seus gatilhos
    for( let trigger of this.triggers ) trigger.addListener( 'click', this.toggle, this );

    // Adiciona evento para ocultar menu, caso se tenha clicado em um objeto fora de si
    m.GameScreen.current.addListener( 'click', OptionsMenu.hideFilterMenuOnBlur, this );
  }

  // Por padrão, deixa menu oculto
  this.visible = false;
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  OptionsMenu.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof OptionsMenu );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'options-menu';

    /// Gatilhos para alternar visibilidade do menu
    component.triggers = [];

    /// Opções
    component.options = {};

    /// Dados de estilo
    component.styleData = {};

    /// Renderiza todo o menu
    component.draw = function () {
      // Renderiza opções do menu
      for( let option in this.options ) this.drawOption( options[ option ] );
    }

    /// Renderiza uma opção do menu
    component.drawOption = function ( targetOption, toHighlight = false, contentWidth = this.styleData.menuContentWidth ) {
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

    /// Alterna exibição do menu
    component.toggle = function () {
      // Alternação da exibição
      return this.visible = !this.visible;
    }

    // Atribuição de propriedades de 'styleData'
    let styleData = component.styleData;

    /// Largura do conteúdo do menu
    styleData.menuContentWidth = 0;

    /// Preenchimento horizontal de opções
    styleData.optionPaddingX = 12;

    /// Preenchimento vertical de opções
    styleData.optionPaddingY = 8;

    /// Cor padrão do plano de fundo de opções do menu
    styleData.optionDefaultBackgroundColor = m.data.colors.semiblack3;

    /// Cor de destaque do plano de fundo de opções do menu
    styleData.optionHighlightedBackgroundColor = m.data.colors.semiwhite1;

    /// Textos das opções
    styleData.optionsText = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 };
  }
}

/// Propriedades do protótipo
OptionsMenu.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: OptionsMenu }
} );

// Métodos não configuráveis de 'OptionsMenu'
Object.defineProperties( OptionsMenu, {
  // Oculta menu caso tenha se clicado fora de si e de seus gatilhos
  hideFilterMenuOnBlur: {
    value: function () {
      // Apenas executa função se menu estiver visível
      if( !this.visible ) return;

      // Identificadores
      var { triggers } = this,
          currentTarget = m.app.pixi.renderer.plugins.interaction.eventData.target;

      // Itera por alvos clicados
      while( currentTarget ) {
        // Caso objeto clicado esteja no menu ou seja um de seus gatilhos, encerra função
        if( currentTarget == this || triggers.includes( currentTarget ) ) return;

        // Atualiza alvo atual
        currentTarget = currentTarget.parent;
      }

      // Oculta menu
      this.visible = false;
    }
  },
  // Emite som ao clicar em uma opção do menu
  playOptionClickSound: {
    value: function () {
      // Emite som em função da visibilidade do menu
      return this.visible ? m.assets.audios.soundEffects[ 'click-deny' ].play() : m.assets.audios.soundEffects[ 'click-next' ].play();
    }
  }
} );
