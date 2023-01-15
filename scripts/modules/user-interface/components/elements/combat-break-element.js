// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CombatBreakElement = function ( config = {} ) {
  // Iniciação de propriedades
  CombatBreakElement.init( this );

  // Identificadores
  var { attacker, defender, attack, defense } = config,
      [ attackerAttributes, defenderAttributes ] = [ attacker.content.stats.attributes.current, defender.content.stats.attributes.current ],
      [ attackerManeuvers, defenderManeuvers ] = [ attacker.content.stats.effectivity.maneuvers, defender.content.stats.effectivity.maneuvers ],
      isDodgeDefense = defense?.maneuver instanceof m.ManeuverDodge,
      [ elementHeading, elementBody ] = [ this.heading, this.body ],
      bodySections = elementBody.sections;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ attacker, defender ].every( being => being instanceof m.Being ) );
    m.oAssert( ![ m.Tulpa, m.Angel ].some( constructor => attacker instanceof constructor ) );
    m.oAssert( attack.constructor == Object );
    m.oAssert( !defense || defense.constructor == Object );
    m.oAssert( attack.maneuver instanceof m.OffensiveManeuver );
    m.oAssert( [ 'primary', 'secondary' ].some( rank => attackerManeuvers[ rank ] == attack.maneuverSource ) );

    // Para caso haja uma defesa
    if( defense ) {
      m.oAssert( defense.maneuver instanceof m.DefensiveManeuver );
      m.oAssert(
        defense.maneuver instanceof m.ManeuverDodge || [ 'primary', 'secondary' ].some( rank => defenderManeuvers[ rank ] == defense.maneuverSource )
      );
    }
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Conteúdo do elemento
  elementContent: {
    // Identificadores
    let combatBreakTexts = m.languages.components.combatBreak(),
        captionStyle = {
          fontName: m.assets.fonts.sourceSansPro.large.name, fontSize: -22
        },
        titleStyle = {
          fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -18
        },
        bodyStyle = {
          fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16
        },
        caption = elementHeading.caption = elementHeading.addChild( new PIXI.BitmapText( combatBreakTexts.caption, captionStyle ) ),
        sectionObjects = {
          attack: {
            titleIcon: m.assets.images.icons.maneuvers[ attack.maneuver.name.replace( /^maneuver-/, '' ) ],
            titleHoverText: combatBreakTexts.getAttackHoverText( attack.maneuver, attack.maneuverSource ),
            dieName: m.assets.images.icons.dices[ attacker.content.typeset.race ],
            dieIconName: m.assets.images.icons.maneuvers[ attack.maneuver.name.replace( /^maneuver-/, '' ) ],
            dieHoverText: combatBreakTexts.getDieAttackHoverText( attack.maneuver ),
            availablePoints: attack.maneuverSource.currentPoints,
            assignedPoints: 0
          },
          defense: {
            titleIcon: m.assets.images.icons.maneuvers[ defense?.maneuver.name.replace( /^maneuver-/, '' ) ?? 'dodge' ],
            titleHoverText: defense ? combatBreakTexts.getDefenseHoverText( defense.maneuver, defense.maneuverSource ) : '',
            dieName: m.assets.images.icons.dices[ defender.content.typeset.race ],
            dieIconName: m.assets.images.icons.maneuvers[ defense?.maneuver.name.replace( /^maneuver-/, '' ) ?? 'dodge' ],
            dieHoverText: defense ? combatBreakTexts.getDieDefenseHoverText( defense.maneuver ) : '',
            availablePoints: isDodgeDefense ? defenderAttributes.agility : defense?.maneuverSource.currentPoints ?? 0,
            assignedPoints: 0,
            isOutsideBody: !defense
          },
          attackModifiers: {
            titleIcon: m.assets.images.icons.stats.modifier,
            titleHoverText: combatBreakTexts.getAttackModifiersHoverText( attack.maneuver ),
            dieName: m.assets.images.icons.dices[ attacker.content.typeset.race ],
            dieIconName: m.assets.images.icons.maneuvers.dodge,
            dieHoverText: combatBreakTexts.getDieDefenseHoverText( { name: 'maneuver-dodge' } ),
            availablePoints: attackerAttributes.agility,
            assignedPoints: attack.maneuver.modifier
          },
          defenseModifiers: {
            titleIcon: m.assets.images.icons.stats.modifier,
            titleHoverText: combatBreakTexts.getDefenseModifiersHoverText( defense?.maneuver ),
            dieName: m.assets.images.icons.dices[ defender.content.typeset.race ],
            dieIconName: m.assets.images.icons.maneuvers.dodge,
            dieHoverText: combatBreakTexts.getDieDefenseHoverText( { name: 'maneuver-dodge' } ),
            availablePoints: !defense || isDodgeDefense ? 0 : defenderAttributes.agility,
            assignedPoints: defense?.maneuver.modifier ?? 0
          }
        };

    // Itera por seções do corpo
    for( let sectionName in sectionObjects ) {
      // Identificadores
      let sectionObject = sectionObjects[ sectionName ],
          bodySection = bodySections[ sectionName ] = sectionObject.isOutsideBody ? new PIXI.Container() : elementBody.addChild( new PIXI.Container() ),
          sectionTitle = bodySection.title = bodySection.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ sectionObject.titleIcon ] ) ),
          sectionBody = bodySection.body = bodySection.addChild( new PIXI.Container() ),
          availablePoints = sectionBody.availablePoints = sectionBody.addChild( new PIXI.BitmapText( sectionObject.availablePoints.toString(), bodyStyle ) ),
          minusArrow = sectionBody.minusArrow = sectionBody.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) ),
          pointsDisplayer = sectionBody.pointsDisplayer = sectionBody.addChild( new PIXI.Graphics() ),
          plusArrow = sectionBody.plusArrow = sectionBody.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) ),
          assignedPoints = sectionBody.assignedPoints = sectionBody.addChild( new PIXI.BitmapText( sectionObject.assignedPoints.toString(), bodyStyle ) ),
          dices = pointsDisplayer.dices = [];

      // Define os pontos mínimos e máximos que podem haver no visualizador
      [ bodySection.minPoints, bodySection.maxPoints ] = [ Number( assignedPoints.text ), 10 ];

      // Registra propriedades a serem usadas por dados da seção criada
      for( let key of [ 'dieName', 'dieIconName', 'dieHoverText' ] ) bodySection[ key ] = sectionObject[ key ];

      // Adiciona dados iniciais ao visualizador de pontos
      for( let i = 0; i < Math.abs( bodySection.minPoints ); i++ ) dices.push( pointsDisplayer.addChild( elementBody.buildDie( bodySection, true ) ) );

      // Atribuição de textos suspensos

      /// Do título da seção
      sectionTitle.hoverText = sectionObject.titleHoverText;

      /// Dos pontos disponíveis e atribuídos
      for( let key of [ 'availablePoints', 'assignedPoints' ] ) sectionBody[ key ].hoverText = combatBreakTexts[ key + 'HoverText' ];
    }

    // Inserção dos componentes do elemento
    this.addChild( elementHeading, elementBody );
  }

  /// Formatação do elemento
  elementStyle: {
    // Identificadores
    let { sectionTitleSize, sectionTitleMarginRight, sectionMarginTop, arrowSize } = elementBody.styleData,
        headingMarginBottom = 16,
        componentsMarginLeft = 8,
        largestAvailablePointsWidth = Object.values( bodySections ).map( section => section.body.availablePoints ).reduce(
          ( accumulator, current ) => accumulator = accumulator.width >= current.width ? accumulator : current
        ).width;

    // Itera por seções do corpo
    for( let sectionName in bodySections ) {
      // Filtra seções que não estejam inseridas no corpo
      if( !elementBody.children.includes( bodySections[ sectionName ] ) ) continue;

      // Identificadores
      let section = bodySections[ sectionName ],
          { title: sectionTitle, body: sectionBody } = section,
          { availablePoints, minusArrow, pointsDisplayer, plusArrow, assignedPoints } = sectionBody;

      // Redimensiona título da seção
      sectionTitle.oScaleByGreaterSize( sectionTitleSize );

      // Configurações das setas de controle de pontos
      for( let arrow of [ minusArrow, plusArrow ] ) {
        // Redimensionamento
        arrow.oScaleByGreaterSize( arrowSize );

        // Habilitação do modo de botão
        arrow.buttonMode = true;
      }

      // Confecciona visualizador de pontos
      elementBody.buildPointsDisplayer( section );

      // Posicionamentos

      /// Do título da seção
      sectionTitle.position.set( 0, section.height * .5 - sectionTitle.height * .5 );

      /// Do corpo da seção
      sectionBody.position.set( sectionTitle.x + sectionTitleSize + sectionTitleMarginRight, section.height * .5 - sectionBody.height * .5 );

      /// Dos componentes do corpo da seção
      for( let i = 0; i < sectionBody.children.length; i++ ) {
        // Identificadores
        let [ currentComponent, previousComponent ] = [ sectionBody.children[ i ], sectionBody.children[ i - 1 ] ],
            previousComponentWidth = previousComponent == availablePoints ? largestAvailablePointsWidth : previousComponent?.width;

        // Posicionamento do componente alvo
        currentComponent.position.set(
          previousComponent ? previousComponent.x + previousComponentWidth + componentsMarginLeft : 0, sectionBody.height * .5 - currentComponent.height * .5
        );
      }

      // Configurações da seta de adição de pontos

      /// Rotação
      plusArrow.angle = 180;

      /// Ajuste do ponto âncora
      plusArrow.anchor.set( 1 );
    }

    // Posiciona cabeçalho da parada
    elementHeading.position.set( this.width * .5 - elementHeading.width * .5, 0 );

    // Posiciona corpo da parada

    /// Posicionamento do corpo inteiro
    elementBody.position.set( this.width * .5 - elementBody.width * .5, elementHeading.y + elementHeading.height + headingMarginBottom );

    /// Posicionamento entre as seções do corpo
    for( let i = 0; i < elementBody.children.length; i++ ) {
      // Identificadores
      let [ currentSection, previousSection ] = [ elementBody.children[ i ], elementBody.children[ i - 1 ] ];

      // Posicionamento do componente alvo
      currentSection.position.set( 0, previousSection ? previousSection.y + previousSection.height + sectionMarginTop : 0 );
    }
  }

  /// Interatividade do elemento
  elementInteraction: {
    // Itera por seções do corpo
    for( let sectionName in bodySections ) {
      // Filtra seções que não estejam inseridas no corpo
      if( !elementBody.children.includes( bodySections[ sectionName ] ) ) continue;

      // Identificadores
      let section = bodySections[ sectionName ],
          { title: sectionTitle, body: sectionBody } = section,
          { availablePoints, minusArrow, pointsDisplayer, plusArrow, assignedPoints } = sectionBody;

      // Itera por componentes da seção
      for( let component of [ sectionTitle, availablePoints, minusArrow, plusArrow, assignedPoints ] ) {
        // Torna componente interativo
        component.interactive = true;

        // Para componentes com texto suspenso, adiciona evento para sua exibição
        if( component.hoverText ) component.addListener( 'mouseover', m.app.showHoverText );
      }

      // Eventos para as setas de pontos

      /// Evento para adicionar pontos a uma seção, e emitir som de clique segundo seu sucesso
      plusArrow.addListener( 'click', () => m.assets.audios.soundEffects[ elementBody.addPoint( section ) ? 'click-next' : 'click-deny' ].play() );

      /// Evento para remover pontos de uma seção, e emitir som de clique segundo seu sucesso
      minusArrow.addListener( 'click', () => m.assets.audios.soundEffects[ elementBody.removePoint( section ) ? 'click-previous' : 'click-deny' ].play() );
    }
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CombatBreakElement.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof CombatBreakElement );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'combat-break-element';

    /// Cabeçalho da parada de combate
    component.heading = new PIXI.Container();

    /// Corpo da parada de combate
    component.body = new PIXI.Container();

    // Atribuição de propriedades de 'body'
    let rootBody = component.body;

    /// Seções do corpo da parada de combate
    rootBody.sections = {};

    /// Dados de estilo
    rootBody.styleData = {};

    /// Monta um visualizador de pontos de manobras
    rootBody.buildPointsDisplayer = function ( bodySection ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( Object.values( this.sections ).some( section => section == bodySection ) );

      // Identificadores
      var { pointsDisplayerPaddingX: paddingX, pointsDisplayerPaddingY: paddingY, dieSize, dieMargin } = this.styleData,
          { pointsDisplayer } = bodySection.body;

      // Limpa renderização atual
      pointsDisplayer.clear();

      // Confecção da nova renderização

      /// Preparação das bordas
      pointsDisplayer.lineStyle( 1, m.data.colors.semiwhite1, 1, 1 );

      /// Preparação do plano de fundo
      pointsDisplayer.beginFill( m.data.colors.gray );

      /// Renderização
      pointsDisplayer.drawRect( 0, 0, paddingX * 2 + dieSize * 10 + dieMargin * 9, dieSize + paddingY * 2 );

      /// Encerramento
      pointsDisplayer.endFill();

      // Inseri dados no visualizador
      pointsDisplayer.dices.forEach( die => this.addDie( bodySection, die ) );

      // Retorna seção passada
      return bodySection;
    }

    /// Monta um dado para uma das seções do corpo da parada de combate
    rootBody.buildDie = function ( bodySection, isFirstBuild = false ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( Object.values( this.sections ).some( section => section == bodySection ) );

      // Identificadores
      var { dieName, dieHoverText } = bodySection,
          { assignedPoints } = bodySection.body,
          isBonus = Number( assignedPoints.text ) >= 0,
          dieIconName = !isBonus ? m.assets.images.icons.stats.penaltyModifier : isFirstBuild ? m.assets.images.icons.stats.modifier : bodySection.dieIconName,
          dieContainer = new PIXI.Container(),
          die = new PIXI.Sprite( PIXI.utils.TextureCache[ dieName ] ),
          dieIcon = die.icon = new PIXI.Sprite( PIXI.utils.TextureCache[ dieIconName ] ),
          combatBreakTexts = m.languages.components.combatBreak();

      // Redimensionamentos

      /// Do dado
      die.oScaleByGreaterSize( this.styleData.dieSize );

      /// De seu ícone
      dieIcon.oScaleByGreaterSize( this.styleData.dieIconSize );

      // Inserção dos componentes do dado em seu contedor
      dieContainer.addChild( die, dieIcon );

      // Posicionamento do ícone do dado
      dieIcon.position.set( dieContainer.width * .5 - dieIcon.width * .5, dieContainer.height * .5 - dieIcon.height * .5 );

      // Interatividade

      /// Torna dado interativo
      die.interactive = true;

      /// Confere a dado seu texto suspenso
      die.hoverText =
        dieIconName == 'penalty' ? combatBreakTexts.diePenaltyHoverText : dieIconName == 'bonus' ? combatBreakTexts.dieBonusHoverText : dieHoverText;

      /// Adiciona evento para exibir texto suspenso do dado
      die.addListener( 'mouseover', m.app.showHoverText );

      // Retorna dado montado
      return dieContainer;
    }

    /// Adiciona dado a um visualizador de pontos
    rootBody.addDie = function ( bodySection, die ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Object.values( this.sections ).some( section => section == bodySection ) );
        m.oAssert( !die || bodySection.body.pointsDisplayer.dices.includes( die ) );
      }

      // Identificadores
      var { pointsDisplayerPaddingX: paddingX, dieMargin } = this.styleData,
          { pointsDisplayer } = bodySection.body,
          dieIndex = pointsDisplayer.dices.indexOf( die );

      // Para caso não tenha sido passado um dado
      if( !die ) {
        // Monta novo dado, adiciona-o ao visualizador de pontos, e captura seu índice
        dieIndex = pointsDisplayer.dices.push( pointsDisplayer.addChild( this.buildDie( bodySection ) ) ) - 1;

        // Captura dado recém-adicionado
        die = pointsDisplayer.dices[ dieIndex ];
      }

      // Posiciona dado no visualizador, segundo a posição do dado anterior a ele no arranjo de dados
      die.position.set( paddingX + dieIndex * die.width + dieIndex * dieMargin, pointsDisplayer.height * .5 - die.height * .5 );

      // Retorna seção passada
      return bodySection;
    }

    /// Remove dado de um visualizador de pontos
    rootBody.removeDie = function ( bodySection ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( Object.values( this.sections ).some( section => section == bodySection ) );

      // Identificadores
      var { pointsDisplayer } = bodySection.body,
          { dices } = pointsDisplayer;

      // Não executa função caso não haja nenhum dado para ser removido
      if( !dices.length ) return false;

      // Remove último dado do visualizador de pontos
      pointsDisplayer.removeChild( dices.pop() ).destroy( { children: true } );

      // Retorna seção
      return bodySection;
    }

    /// Adiciona ponto a um visualizador de pontos
    rootBody.addPoint = function ( bodySection ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( Object.values( this.sections ).some( section => section == bodySection ) );

      // Identificadores
      var { availablePoints, pointsDisplayer, assignedPoints } = bodySection.body,
          { dices } = pointsDisplayer;

      // Não executa função caso quantidade máxima de pontos esteja presente
      if( Number( assignedPoints.text ) >= bodySection.maxPoints ) return false;

      // Não executa função caso não haja mais pontos a serem adicionados
      if( !Number( availablePoints.text ) ) return false;

      // Atualiza textos sobre pontos

      /// De pontos disponíveis
      availablePoints.text = Number( availablePoints.text ) - 1;

      /// De pontos atribuídos
      assignedPoints.text = Number( assignedPoints.text ) + 1;

      // Controla dados do visualizador de pontos, em função da quantidade atual de pontos atribuídos
      return Number( assignedPoints.text ) > 0 ? this.addDie( bodySection ) : this.removeDie( bodySection );
    }

    /// Remove ponto de um visualizador de pontos
    rootBody.removePoint = function ( bodySection ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( Object.values( this.sections ).some( section => section == bodySection ) );

      // Identificadores
      var { availablePoints, pointsDisplayer, assignedPoints } = bodySection.body,
          { dices } = pointsDisplayer;

      // Não executa função caso quantidade mínima de pontos esteja presente
      if( Number( assignedPoints.text ) <= bodySection.minPoints ) return false;

      // Atualiza textos sobre pontos

      /// De pontos disponíveis
      availablePoints.text = Number( availablePoints.text ) + 1;

      /// De pontos atribuídos
      assignedPoints.text = Number( assignedPoints.text ) - 1;

      // Controla dados do visualizador de pontos, em função da quantidade atual de pontos atribuídos
      return Number( assignedPoints.text ) < 0 ? this.addDie( bodySection ) : this.removeDie( bodySection );
    }

    // Atribuição de propriedades de 'body.styleData'
    let bodyStyleData = rootBody.styleData;

    /// Registra margem vertical de uma seção
    bodyStyleData.sectionMarginTop = 12;

    /// Registra tamanho do ícone de título de uma seção
    bodyStyleData.sectionTitleSize = 25;

    /// Registra margem do título de uma seção
    bodyStyleData.sectionTitleMarginRight = 20;

    /// Registra espaço horizontal de início e fim de um visualizador de dados
    bodyStyleData.pointsDisplayerPaddingX = 6;

    /// Registra espaço vertical de início e fim de um visualizador de dados
    bodyStyleData.pointsDisplayerPaddingY = 5;

    /// Registra tamanho de um dado
    bodyStyleData.dieSize = 25;

    /// Registra tamanho do ícone de um dado
    bodyStyleData.dieIconSize = 12;

    /// Registra margem entre dados
    bodyStyleData.dieMargin = 6;

    /// Registra tamanho das setas de uma seção
    bodyStyleData.arrowSize = 16;
  }
}

/// Propriedades do protótipo
CombatBreakElement.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CombatBreakElement }
} );
