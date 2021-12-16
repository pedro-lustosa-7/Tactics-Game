// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const GameTable = function ( config = {} ) {
  // Iniciação de propriedades
  GameTable.init( this );

  // Identificadores
  var { name, tableWidth, captionText, dataFeed, columns, styleData = {} } = config,
      { heading: tableHeading, body: tableBody } = this.sections,
      [ tableCaption, headingColumns ] = [ tableHeading.caption, tableHeading.columns ],
      [ bodyRows, bodyColumns ] = [ tableBody.rows, tableBody.columns ];

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( typeof captionText == 'string' );
    m.oAssert( Array.isArray( dataFeed ) );
    m.oAssert( columns.constructor instanceof Object );
    m.oAssert( Object.keys( columns ).length >= 2 );
    m.oAssert( Object.values( columns ).every( column => typeof column?.displayName == 'string' && typeof column.content == 'function' ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  if( name ) this.name = name.endsWith( '-' + this.name ) ? name : name + '-' + this.name;

  /// Adiciona coluna de ordem às demais, se desejada
  if( config.orderColumn ) columns.order = {
    displayName: 'Ordem', content: () => '0', order: -10
  };

  /// Ajusta configurações do estilo da tabela, se aplicável
  for( let key in styleData ) this.styleData[ key ] &&= styleData[ key ];

  /// Inserção de elementos
  this.addChild( tableHeading, tableBody );

  /// Inserção do conteúdo da tabela
  insertContent: {
    // Identificadores
    let columnNames = Object.keys( columns ).sort( ( a, b ) => columns[ a ].order ?? 0 - columns[ b ].order ?? 0 ),
        captionTextStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 },
        headingTextStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16 },
        bodyTextStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -15 };

    // Inserção do título da tabela
    tableCaption.bitmap = tableCaption.addChild( new PIXI.BitmapText( captionText, captionTextStyle ) );

    // Iteração por nomes das colunas
    for( let columnName of columnNames ) {
      // Atribuição da coluna alvo no cabeçalho
      headingColumns[ columnName ] = tableHeading.addChild( new PIXI.Graphics() );

      // Atribuição do texto da coluna alvo no cabeçalho
      headingColumns[ columnName ].bitmap = headingColumns[ columnName ].addChild( new PIXI.BitmapText( columns[ columnName ].displayName, headingTextStyle ) );
    }

    // Geração das fileiras do corpo da tabela
    for( let i = 0; i < dataFeed.length; i++ ) {
      // Geração e inserção de nova fileira
      bodyRows.push( tableBody.addChild( new PIXI.Graphics() ) );

      // Captura objeto de dados a popular fileira alvo
      bodyRows[ i ].source = dataFeed[ i ];

      // Atribuição de colunas à nova fileira
      bodyRows[ i ].columns = {};

      // Caso se deseje uma coluna de ordem, atualiza sua função de conteúdo
      if( config.orderColumn ) columns.order.content = () => ( i + 1 ).toString();

      // Iteração por nomes das colunas
      for( let columnName of columnNames ) {
        // Identificadores
        let rowColumns = bodyRows[ i ].columns;

        // Atribuição da coluna alvo no corpo
        rowColumns[ columnName ] = bodyRows[ i ].addChild( new PIXI.Graphics() );

        // Atribuição do texto da coluna alvo no corpo
        rowColumns[ columnName ].bitmap = rowColumns[ columnName ].addChild( new PIXI.BitmapText(
          columns[ columnName ].content( dataFeed[ i ] ), bodyTextStyle
        ) );

        // Inicia coluna no objeto de colunas do corpo da tabela
        bodyColumns[ columnName ] ??= [];

        // Captura coluna alvo da fileira atual
        bodyColumns[ columnName ].push( rowColumns[ columnName ] );
      }
    }
  }

  /// Formatação da tabela
  formatTable: {
    // Identificadores
    let headingColumnCells = Object.values( headingColumns ),
        tableColumns = Object.values( bodyColumns ).map( ( columnCells, index ) => [ headingColumnCells[ index ], ...columnCells ] ),
        largestWidths = tableColumns.map(
          cells => cells.reduce( ( accumulator, current ) => accumulator.width < current.width ? current : accumulator )
        ).map( cell => cell.width );

    // Renderiza células, de modo que todas tenham a largura da maior célula de sua coluna
    for( let i = 0; i < tableColumns.length; i++ ) tableColumns[ i ].forEach( cell => this.drawCell( cell, largestWidths[ i ], i == 0 ) );

    // Posiciona horizontalmente células

    /// Do cabeçalho
    for( let i = 0, previousCell; i < headingColumnCells.length; i++, previousCell = headingColumnCells[ i - 1 ] )
      headingColumnCells[ i ].x = previousCell ? previousCell.x + previousCell.width : 0;

    /// Do corpo
    for( let row of bodyRows ) {
      // Identificadores
      let rowColumns = Object.values( row.columns );

      // Posicionamento da célula
      for( let i = 0, previousCell; i < rowColumns.length; i++, previousCell = rowColumns[ i - 1 ] )
        rowColumns[ i ].x = previousCell ? previousCell.x + previousCell.width : 0;
    }

    // Renderiza título da tabela
    this.drawCaption();

    // Posiciona verticalmente células

    /// Do cabeçalho
    for( let cell of headingColumnCells ) cell.y = tableCaption.y + tableCaption.height;

    /// Do corpo

    //// Contedor
    tableBody.y = tableHeading.y + tableHeading.height;

    //// Fileiras
    for( let i = 0, previousRow; i < bodyRows.length; i++, previousRow = bodyRows[ i - 1 ] )
      bodyRows[ i ].y = previousRow ? previousRow.y + previousRow.height : 0;

    // Renderiza fileiras da tabela
    for( let row of bodyRows ) this.drawBodyRow( row );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GameTable.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof GameTable );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'game-table';

    /// Seções
    component.sections = {};

    /// Dados de estilo
    component.styleData = {};

    /// Renderiza a célula de título
    component.drawCaption = function () {
      // Identificadores
      var tableCaption = this.sections.heading.caption,
          captionText = tableCaption.bitmap,
          { captionBackgroundColor, borderWidth, borderColor, cellPaddingX, cellPaddingY } = this.styleData;

      // Limpa renderização atual
      tableCaption.clear();

      // Renderiza célula

      /// Definição das bordas
      tableCaption.lineStyle( borderWidth, borderColor, 1, 0 );

      /// Cor de preenchimento
      tableCaption.beginFill( captionBackgroundColor );

      /// Renderização
      tableCaption.drawRect( 0, 0, Math.max( tableCaption.width + cellPaddingX, this.width ) - borderWidth, tableCaption.height + cellPaddingY );

      /// Encerramento
      tableCaption.endFill();

      // Posiciona texto do título
      captionText.position.set( tableCaption.width * .5 - captionText.width * .5, tableCaption.height * .5 - captionText.height * .5 );

      // Atribui cor contrastiva ao texto do título
      captionText.tint = m.data.colors.contrastWith( captionBackgroundColor );
    }

    /// Renderiza uma fileira do corpo
    component.drawBodyRow = function ( targetRow, targetColor ) {
      // Identificadores
      var { heading: tableHeading, body: tableBody } = this.sections,
          { rows: bodyRows } = tableBody,
          targetCells = Object.values( targetRow.columns ?? {} );

      // Se não definida, atribui valor padrão para cor da fileira
      targetColor ??= bodyRows.indexOf( targetRow ) % 2 ? this.styleData.bodyEvenRowsColor : this.styleData.bodyOddRowsColor;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Object.values( tableBody.rows ).some( row => row == targetRow ) );
        m.oAssert( Object.values( m.data.colors ).includes( targetColor ) );
      }

      // Limpa renderização atual
      targetRow.clear();

      // Renderiza fileira

      /// Cor de preenchimento
      targetRow.beginFill( targetColor );

      /// Renderização
      targetRow.drawRect( 0, 0, targetRow.width, targetRow.height );

      /// Encerramento
      targetRow.endFill();

      // Atribui cor a textos da fileira

      /// Definição da cor
      let textColor = m.data.colors.contrastWith( targetColor );

      /// Atribuição da cor
      for( let cell of targetCells ) cell.bitmap.tint = textColor;
    }

    /// Renderiza uma célula
    component.drawCell = function ( targetCell, contentWidth, isFirst = false ) {
      // Identificadores
      var { heading: tableHeading, body: tableBody } = this.sections,
          [ cellWidth, cellHeight ] = [ contentWidth + this.styleData.cellPaddingX, targetCell.height + this.styleData.cellPaddingY ],
          cellText = targetCell.bitmap,
          { headingBackgroundColor, borderWidth, borderColor } = this.styleData;

      // Validação
      if( m.app.isInDevelopment )
        m.oAssert( Object.values( tableHeading.columns ).concat( Object.values( tableBody.columns ).flat() ).some( cell => cell == targetCell ) );

      // Limpa renderização atual
      targetCell.clear();

      // Define bordas da célula
      borderConfig: {
        // Cor das bordas
        targetCell.beginFill( borderColor );

        // Borda esquerda
        if( isFirst ) targetCell.drawRect( 0, 0, borderWidth, cellHeight );

        // Borda direita
        targetCell.drawRect( cellWidth - borderWidth, 0, borderWidth, cellHeight );

        // Borda inferior
        targetCell.drawRect( 0, cellHeight - borderWidth, cellWidth, borderWidth );

        // Encerra renderização
        targetCell.endFill();
      }

      // Renderiza corpo da célula
      drawBody: {
        // Caso célula alvo não seja uma de cabeçalho, não executa bloco
        if( !Object.values( tableHeading.columns ).includes( targetCell ) ) break drawBody;

        // Identificadores
        let [ xStart, yStart ] = [ isFirst ? borderWidth : 0, 0 ],
            [ bodyWidth, bodyHeight ] = [ cellWidth - borderWidth * ( isFirst ? 2 : 1 ), cellHeight - borderWidth ];

        // Confecção do plano de fundo

        /// Cor de preenchimento
        targetCell.beginFill( headingBackgroundColor );

        /// Renderização
        targetCell.drawRect( xStart, yStart, bodyWidth, bodyHeight );

        /// Encerramento
        targetCell.endFill();

        // Atribui cor contrastiva ao texto da célula
        cellText.tint = m.data.colors.contrastWith( headingBackgroundColor );
      }

      // Posiciona texto da célula
      cellText.position.set( targetCell.width * .5 - cellText.width * .5, targetCell.height * .5 - cellText.height * .5 );

      // Retorna célula
      return targetCell;
    }

    // Atribuição de propriedades de 'sections'
    let rootSections = component.sections;

    /// Cabeçalho
    rootSections.heading = new PIXI.Container();

    /// Corpo
    rootSections.body = new PIXI.Container();

    // Atribuição de propriedades de 'sections.heading'
    let heading = rootSections.heading;

    /// Título
    heading.caption = heading.addChild( new PIXI.Graphics() );

    /// Colunas
    heading.columns = {};

    // Atribuição de propriedades de 'sections.heading'
    let body = rootSections.body;

    /// Colunas
    body.columns = {};

    /// Fileiras
    body.rows = [];

    // Atribuição de propriedades de 'styleData'
    let styleData = component.styleData;

    /// Espessura da borda
    styleData.borderWidth = 1;

    /// Cor da borda
    styleData.borderColor = m.data.colors.semiwhite1;

    /// Preenchimento horizontal de células
    styleData.cellPaddingX = 12;

    /// Preenchimento horizontal de células
    styleData.cellPaddingY = 8;

    /// Cor do plano de fundo de células de título
    styleData.captionBackgroundColor = m.data.colors.semiblack1;

    /// Cor do plano de fundo de células do cabeçalho
    styleData.headingBackgroundColor = m.data.colors.semiblack2;

    /// Cor do plano de fundo de fileiras ímpares do corpo
    styleData.bodyOddRowsColor = m.data.colors.semiblack3;

    /// Cor do plano de fundo de fileiras pares do corpo
    styleData.bodyEvenRowsColor = m.data.colors.semiblack4;
  }
}

/// Propriedades do protótipo
GameTable.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: GameTable }
} );
