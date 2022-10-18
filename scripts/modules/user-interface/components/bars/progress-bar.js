// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ProgressBar = function ( config = {} ) {
  // Iniciação de propriedades
  ProgressBar.init( this );

  // Identificadores
  var { name, caption, startDegree = 1, action, isToShowDegree = false, styleData = {} } = config,
      { container: barContainer, container: { bar: barBody, button: barButton } } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ name, caption ].every( value => !value || typeof value == 'string' ) );
    m.oAssert( startDegree >= 0 && startDegree <= 1 );
    m.oAssert( typeof action == 'function' );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do nome
  if( name ) this.name = name.endsWith( '-' + this.name ) ? name : name + '-' + this.name;

  /// Atribuição do indicativo de se grau de progresso da barra deve ser mostrado
  barBody.isToShowDegree = Boolean( isToShowDegree );

  /// Ajusta configurações do estilo da barra, se aplicável
  for( let key in styleData )
    if( key in this.styleData ) this.styleData[ key ] = styleData[ key ];

  /// Conteúdo da barra
  barContent: {
    // Identificadores
    let barCaption = this.caption = new PIXI.BitmapText( caption, this.styleData.textStyle );

    // Inserção de elementos
    this.addChild( barCaption, barContainer );
  }

  /// Formatação da barra
  barStyle: {
    // Identificadores
    let { caption: barCaption } = this;

    // Confecção do botão da barra

    /// Cor de preenchimento
    barButton.beginFill( this.styleData.buttonColor );

    /// Renderização
    barButton.drawCircle( 0, 0, 6 );

    /// Encerramento
    barButton.endFill();

    // Definição do grau de progresso inicial da barra, e consequente renderização de seu preenchimento
    barBody.setDegree( startDegree );

    // Posicionamentos

    /// Do contedor da barra
    barContainer.y = barCaption.y + barCaption.height + 8;

    /// Do botão da barra
    barButton.y = barButton.height * .5;

    /// Da barra de progresso e de seu título
    for( let component of [ barCaption, barBody ] ) component.x = barContainer.width * .5 - component.width * .5;
  }

  /// Interatividade da barra
  barInteraction: {
    // Torna botão interativo
    barButton.buttonMode = barButton.interactive = true;

    // Eventos

    /// Sinalizador de início do deslocamento do botão
    barButton.addListener( 'mousedown', () => barButton.isMoving = true );

    /// Atualização da renderização da barra
    barButton.addListener( 'mousemove', barContainer.updateDrawing, barContainer );

    /// Ação desejada
    barButton.addListener( 'mousemove', eventData => barButton.isMoving ? action( barBody.degree, eventData ) : null );

    /// Sinalizador de fim do deslocamento do botão
    for( let eventName of [ 'mouseup', 'mouseout' ] ) barButton.addListener( eventName, () => barButton.isMoving = false );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ProgressBar.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof ProgressBar );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'progress-bar';

    /// Título
    component.caption = null;

    /// Contedor da barra de progresso
    component.container = new PIXI.Container();

    /// Dados de estilo
    component.styleData = {};

    // Atribuição de propriedades de 'container'
    let container = component.container;

    /// Barra de progresso
    container.bar = container.addChild( new PIXI.Graphics() );

    /// Botão de controle do progresso
    container.button = container.addChild( new PIXI.Graphics() );

    /// Renderiza barra de progresso
    container.draw = function( fillWidth = 0, isToSkipDegree = false ) {
      // Identificadores
      var { bar: barBody, button: barButton } = this,
          { barWidth, barFillColor, barEmptyColor, barBorderColor } = component.styleData,
          borderSize = 1,
          [ buttonLeftOffset, buttonRightOffset ] = [ barButton.width * .5, barWidth - barButton.width * .5 ];

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( typeof fillWidth == 'number' );

      // Ajusta largura do preenchimento para que esteja dentro dos limites de sua barra

      /// Limite esquerdo
      if( fillWidth <= buttonLeftOffset ) fillWidth = 0;

      /// Limite direito
      if( fillWidth >= buttonRightOffset ) fillWidth = barWidth;

      // Limpa renderização atual da barra
      barBody.clear();

      // Confecção da nova barra

      /// Bordas

      //// Estilo
      barBody.lineStyle( borderSize, barBorderColor, 1, 1 );

      //// Renderização
      barBody.drawRoundedRect( 0, 0, barWidth, barButton.height, 10 );

      //// Zeramento, para que não sejam usadas também na renderização dos preenchimentos
      barBody.lineStyle();

      /// Espaço preenchido

      //// Plano de fundo
      barBody.beginFill( barFillColor );

      //// Renderização
      barBody.drawRoundedRect( 0, 0, fillWidth, barButton.height, 10 );

      //// Encerramento
      barBody.endFill();

      /// Espaço vazio

      //// Plano de fundo
      barBody.beginFill( barEmptyColor );

      //// Renderização
      barBody.drawRoundedRect( fillWidth, 0, barWidth - fillWidth, barButton.height, 10 );

      //// Encerramento
      barBody.endFill();

      // Posicionamento horizontal do botão
      barButton.x = Math.max( Math.min( barBody.x + fillWidth, buttonRightOffset ), buttonLeftOffset );

      // Atualiza grau de progresso da barra, se assim explicitado
      if( !isToSkipDegree ) barBody.setDegree();

      // Retorna contedor
      return this;
    }

    /// Atualiza renderização da barra
    container.updateDrawing = function ( event ) {
      // Apenas executa função caso botão da barra esteja sendo movido
      if( !this.button.isMoving ) return;

      // Apenas executa função caso botão da barra esteja sendo movido horizontalmente
      if( !event.data.originalEvent.movementX ) return;

      // Atualiza renderização da barra de progresso
      return this.draw( this.button.x + event.data.originalEvent.movementX );
    }

    // Atribuição de propriedades de 'container.bar'
    let bar = container.bar;

    /// Grau de progresso
    bar.degree = 0;

    /// Indica se grau de progresso deve ser mostrado
    bar.isToShowDegree = false;

    /// Define grau de progresso da barra
    bar.setDegree = function ( newDegree ) {
      // Identificadores
      var { caption: barCaption } = component,
          { button: barButton } = container,
          { barWidth } = component.styleData,
          [ buttonLeftOffset, buttonRightOffset ] = [ barButton.width * .5, barWidth - barButton.width * .5 ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( [ 'undefined', 'number' ].some( type => typeof newDegree == type ) );
        m.oAssert( !newDegree || newDegree >= 0 && newDegree <= 1 );
      }

      // Atualiza grau da barra
      this.degree = newDegree ?? ( barButton.x - buttonLeftOffset ) / ( buttonRightOffset - buttonLeftOffset );

      // Se aplicável, mostra valor atual do grau de progresso
      if( this.isToShowDegree ) barCaption.text = barCaption.text.replace( /: \d+$/, '' ) + `: ${ Math.round( this.degree * 100 ) }`;

      // Caso tenha sido passado um novo grau, atualiza renderização da barra de progresso
      if( newDegree !== undefined ) container.draw( newDegree * ( buttonRightOffset - buttonLeftOffset ) + buttonLeftOffset, true );

      // Retorna barra de progresso
      return this;
    }

    // Atribuição de propriedades de 'container.button'
    let button = container.button;

    /// Indica se botão está sendo movido ou não
    button.isMoving = false;

    // Atribuição de propriedades de 'styleData'
    let styleData = component.styleData;

    /// Estilo do título da barra de progresso
    styleData.textStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16 };

    /// Cor do botão da barra de progresso
    styleData.buttonColor = m.data.colors.darkRed;

    /// Largura da barra de progresso
    styleData.barWidth = 120;

    /// Cor do preenchimento da barra de progresso
    styleData.barFillColor = m.data.colors.orange;

    /// Cor do preenchimento da barra de progresso
    styleData.barEmptyColor = m.data.colors.black;

    /// Cor da borda da barra de progresso
    styleData.barBorderColor = m.data.colors.semiwhite2;
  }
}

/// Propriedades do protótipo
ProgressBar.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: ProgressBar }
} );
