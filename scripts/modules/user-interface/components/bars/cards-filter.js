// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CardsFilter = function ( config ) {
  // Iniciação de propriedades
  CardsFilter.init( this );

  // Identificadores
  var { type } = config,
      { heading: filterHeading, body: filterBody } = this.sections,
      [ headingPaddingX, barHeight ] = [ 6, 40 ];

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'command', 'creature', 'equipment', 'magic' ].includes( type ) );

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do tipo
  this.type = type;

  /// Configurações das seções da barra

  //// Cabeçalho
  configHeading: {
    // Identificadores
    let headingCaption = type == 'command' ? m.displayTexts.getCardComponent( type ) : m.displayTexts.getPrimitiveType( type, { plural: true } ),
        headingText = new PIXI.BitmapText( headingCaption, {
          fontName: m.assets.fonts.sourceSansPro.large.name, fontSize: -22
        } ),
        sectionsSelector = type == 'command' ? null : new PIXI.Sprite( PIXI.utils.TextureCache[ 'arrow-1' ] ),
        sectionsSelectorMarginX = 12;

    // Texto

    /// Inclusão
    filterHeading.caption = filterHeading.addChild( headingText );

    /// Posicionamento
    filterHeading.caption.position.set( headingPaddingX, barHeight * .5 - filterHeading.caption.height * .5 );

    // Seletor de seções, se aplicável
    if( sectionsSelector ) {
      // Inclusão
      filterHeading.selector = filterHeading.addChild( sectionsSelector );

      // Medidas
      sectionsSelector.scale.set( .19 );

      // Âncoras
      sectionsSelector.anchor.set( .5 );

      // Rotacionamento
      sectionsSelector.angle = 270;

      // Posicionamento
      sectionsSelector.position.set( headingText.width + sectionsSelector.width * .5 + sectionsSelectorMarginX, barHeight * .5 + 2 );

      // Interatividade
      filterHeading.buttonMode = filterHeading.interactive = true;
    }
  }

  //// Corpo
  configBody: {
    switch( type ) {
      case 'command':
        break;
      case 'creature':
        break;
      case 'equipment':
        break;
      case 'magic':
    }
  }

  /// Renderização dos elementos
  this.draw( filterHeading.width + headingPaddingX * 2, barHeight );

  /// Inserção de elementos
  this.addChild( filterHeading, filterBody );
}

/// Propriedades do construtor
Object.defineProperties( CardsFilter, {
  // Inicia objeto
  init: {
    value: function( component ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( component instanceof CardsFilter );

      // Atribuição de propriedades iniciais

      /// Nome
      component.name = 'cards-filter';

      /// Tipo
      component.type = '';

      /// Seções
      component.sections = {};

      /// Renderiza barra do filtro
      component.draw = function( headingWidth, barHeight ) {
        // Identificadores
        var { heading: filterHeading, body: filterBody } = component.sections;

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( headingWidth && barHeight );

        // Renderização do cabeçalho

        /// Confecção
        filterHeading.beginFill( m.data.colors.semiblack1 );

        /// Corporificação
        filterHeading.drawRect( 0, 0, headingWidth, barHeight );

        /// Encerramento
        filterHeading.endFill();

        /// Ajusta posição horizontal do seletor de menu, se aplicável
        if( filterHeading.selector )
          filterHeading.selector.x = filterHeading.x + filterHeading.width - filterHeading.selector.width * .5 - filterHeading.caption.x;

        // Renderização do corpo

        /// Confecção
        filterBody.beginFill( m.data.colors.semiblack2 );

        /// Corporificação
        filterBody.drawRect( 0, 0, m.app.pixi.screen.width - filterHeading.width, barHeight );

        /// Encerramento
        filterBody.endFill();

        // Posicionamento horizontal do corpo
        filterBody.x = filterHeading.width;
      }

      // Atribuição de propriedades de 'sections'
      let rootSections = component.sections;

      /// Cabeçalho
      rootSections.heading = new PIXI.Graphics();

      /// Corpo
      rootSections.body = new PIXI.Graphics();

      // Atribuição de propriedades de 'sections.heading'
      let heading = rootSections.heading;

      /// Legenda
      heading.caption = undefined;

      /// Seletor de seções
      heading.selector = null;

      // Atribuição de propriedades de 'sections.body'
      let body = rootSections.body;

      /// Seções
      body.sections = {};
    }
  }
} );

/// Propriedades do protótipo
CardsFilter.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CardsFilter }
} );
