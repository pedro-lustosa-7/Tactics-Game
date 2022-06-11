// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ToggleableMenu = function ( config = {} ) {
  // Iniciação de propriedades
  ToggleableMenu.init( this );

  // Identificadores
  var { triggers = [] } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( triggers.length );
    m.oAssert( triggers.every( trigger => trigger instanceof PIXI.DisplayObject ) );
  }

  // Superconstrutor
  m.GameMenu.call( this, config );

  // Configurações pós-superconstrutor

  /// Atribuição dos gatilhos de exibição do menu
  this.triggers = triggers;

  /// Interatividade do menu
  menuInteraction: {
    // Habilita cursor de botão para opções do menu
    for( let option in this.options ) this.options[ option ].buttonMode = true;

    // Alterna exibição do menu, ao se clicar em seus gatilhos
    for( let trigger of this.triggers ) trigger.addListener( 'click', this.toggle, this );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ToggleableMenu.init = function ( menu ) {
    // Chama 'init' ascendente
    m.GameMenu.init( menu );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( menu instanceof ToggleableMenu );

    // Atribuição de propriedades iniciais

    /// Nome
    menu.name = 'toggleable-menu';

    /// Gatilhos para alternar visibilidade do menu
    menu.triggers = [];

    /// Alterna exibição do menu
    menu.toggle = function () {
      // Alternação da exibição
      return this.visible = !this.visible;
    }

    // Oculta menu caso tenha se clicado fora de si e de seus gatilhos
    menu.disposeOnBlur = function ( eventData = {} ) {
      // Apenas executa função se menu estiver visível
      if( !this.visible ) return;

      // Identificadores
      var { target: currentTarget } = eventData,
          { triggers } = this;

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

    // Atribuição de propriedades de 'styleData'
    let styleData = menu.styleData;

    /// Largura do conteúdo do menu
    styleData.menuContentWidth = 0;

    /// Preenchimento horizontal de opções
    styleData.optionPaddingX = 12;

    /// Preenchimento vertical de opções
    styleData.optionPaddingY = 8;

    /// Margem para seta indicadora de submenu, para quando largura do menu for dinâmica e houver submenus
    styleData.optionArrowMarginX = 2;

    /// Cor padrão do plano de fundo de opções do menu
    styleData.optionDefaultBackgroundColor = m.data.colors.semiblack3;

    /// Cor de destaque do plano de fundo de opções do menu
    styleData.optionHighlightedBackgroundColor = m.data.colors.semiwhite1;

    /// Textos das opções
    styleData.optionsText = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 };

    /// Alinhamento horizontal dos textos do menu
    styleData.isToCenterTexts = true;
  }
}

/// Propriedades do protótipo
ToggleableMenu.prototype = Object.create( m.GameMenu.prototype, {
  // Construtor
  constructor: { value: ToggleableMenu }
} );
