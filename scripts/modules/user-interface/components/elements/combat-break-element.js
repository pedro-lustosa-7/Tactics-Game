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
            diePath: m.assets.images.icons.dices[ attacker.content.typeset.race ],
            dieIconPath: m.assets.images.icons.maneuvers[ attack.maneuver.name.replace( /^maneuver-/, '' ) ],
            availablePoints: attack.maneuverSource.currentPoints,
            assignedPoints: 0
          },
          defense: {
            titleIcon: m.assets.images.icons.maneuvers[ defense?.maneuver.name.replace( /^maneuver-/, '' ) ?? 'dodge' ],
            diePath: m.assets.images.icons.dices[ defender.content.typeset.race ],
            dieIconPath: m.assets.images.icons.maneuvers[ defense?.maneuver.name.replace( /^maneuver-/, '' ) ?? 'dodge' ],
            availablePoints: isDodgeDefense ? defenderAttributes.agility : defense?.maneuverSource.currentPoints ?? 0,
            assignedPoints: 0,
            isOutsideBody: !defense
          },
          attackModifiers: {
            titleIcon: m.assets.images.icons.stats.staticModifier,
            diePath: m.assets.images.icons.dices[ attacker.content.typeset.race ],
            startingDieIconPath: m.assets.images.icons.stats.staticModifier,
            dieIconPath: m.assets.images.icons.maneuvers.dodge,
            availablePoints: attackerAttributes.agility,
            assignedPoints: attack.maneuver.staticModifier
          },
          defenseModifiers: {
            titleIcon: m.assets.images.icons.stats.staticModifier,
            diePath: m.assets.images.icons.dices[ defender.content.typeset.race ],
            startingDieIconPath: m.assets.images.icons.stats.staticModifier,
            dieIconPath: m.assets.images.icons.maneuvers.dodge,
            availablePoints: !defense || isDodgeDefense ? 0 : defenderAttributes.agility,
            assignedPoints: defense?.maneuver.staticModifier ?? 0
          }
        };

    // Itera por seções do corpo
    for( let sectionName in sectionObjects ) {
      // Identificadores
      let sectionObject = sectionObjects[ sectionName ],
          bodySection = bodySections[ sectionName ] = sectionObject.isOutsideBody ? new PIXI.Container() : elementBody.addChild( new PIXI.Container() ),
          sectionTitle = bodySection.title = bodySection.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ sectionObject.titleIcon ] ) ),
          availablePoints = bodySection.availablePoints = bodySection.addChild( new PIXI.BitmapText( sectionObject.availablePoints.toString(), bodyStyle ) ),
          assignedPoints = bodySection.assignedPoints = bodySection.addChild( new PIXI.BitmapText( sectionObject.assignedPoints.toString(), bodyStyle ) ),
          minusArrow = bodySection.minusArrow = bodySection.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) ),
          plusArrow = bodySection.plusArrow = bodySection.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) ),
          pointsDisplayer = bodySection.pointsDisplayer = bodySection.addChild( new PIXI.Graphics() ),
          dices = pointsDisplayer.dices = [];

      // Define os pontos mínimos e máximos que podem haver no visualizador
      [ bodySection.minPoints, bodySection.maxPoints ] = [ Number( assignedPoints.text ), 10 ];

      // Adiciona pontos iniciais ao contedor de pontos
      for( let i = 0; i < bodySection.minPoints; i++ )
        dices.push( pointsDisplayer.addChild( elementBody.buildDie( sectionObject.diePath, sectionObject.startingDieIconPath ?? sectionObject.dieIconPath ) ) );

      // Registra propriedades pertinentes na seção criada
      for( let key of [ 'diePath', 'dieIconPath' ] ) bodySection[ key ] == sectionObject[ key ];
    }
  }

  /// Formatação do elemento
  elementStyle: {
    // Itera por seções do corpo
    for(  let sectionName in bodySection ) {
      // Filtra seções que não estejam inseridas no corpo
      if( !elementBody.children.includes( bodySection[ sectionName ] ) ) continue;

      // Identificadores
      let section = bodySection[ sectionName ];
    }
  }

  /// Interatividade do elemento
  elementInteraction: {

  }

  // Inserção dos componentes do elemento
  this.addChild( elementHeading, elementBody );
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

    /// Monta um visualizador de pontos de manobras
    rootBody.buildPointsDisplayer = function ( pointsDisplayer ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( Object.values( this.sections ).some( section => section.pointsDisplayer == pointsDisplayer ) );

      // Limpa renderização atual
      pointsDisplayer.clear();

      // Confecção da nova renderização

      /// Preparação das bordas
      pointsDisplayer.lineStyle( 1, m.data.colors.semiwhite1, 1, 1 );

      /// Preparação do plano de fundo
      pointsDisplayer.beginFill( m.data.colors.gray );

      /// Renderização
      pointsDisplayer.drawRect( 0, 0, 328, 40 );

      /// Encerramento
      pointsDisplayer.endFill();

      // Inseri dados no visualizador
      pointsDisplayer.dices.forEach( die => this.insertDie( pointsDisplayer, die ) );

      // Retorna visualizador de pontos
      return pointsDisplayer;
    }

    /// Monta um dado para uma das seções do corpo da parada de combate
    rootBody.buildDie = function ( diePath, dieIconPath ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( [ diePath, dieIconPath ].every( path => path && typeof path == 'string' ) );

      // Identificadores
      var die = new PIXI.Sprite( PIXI.utils.TextureCache[ diePath ] ),
          dieIcon = die.icon = new PIXI.Sprite( PIXI.utils.TextureCache[ dieIconPath ] );

      // Redimensionamentos

      /// Do dado
      die.oScaleByGreaterSize( 25 );

      /// De seu ícone
      dieIcon.oScaleByGreaterSize( 16 );

      // Inserção do ícone no dado
      die.addChild( dieIcon );

      // Posicionamento do ícone do dado
      dieIcon.position.set( die.width * .5 - dieIcon.width * .5, die.height * .5 - dieIcon.height * .5 );

      // Retorna dado montado
      return die;
    }

    /// Inseri dado em um visualizador de pontos
    rootBody.insertDie = function ( pointsDisplayer, die ) {
      // Identificadores
      var [ paddingX, marginX ] = [ 12, 6 ],
          dieIndex = pointsDisplayer.dices.indexOf( die );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Object.values( this.sections ).some( section => section.pointsDisplayer == pointsDisplayer ) );
        m.oAssert( dieIndex > -1 );
        m.oAssert( pointsDisplayer.dices.slice( 0, dieIndex ).every( die => pointsDisplayer.children.includes( die ) ) );
      }

      // Caso ele ainda não esteja lá, adiciona dado ao visualizador de pontos
      if( !pointsDisplayer.children.includes( die ) ) pointsDisplayer.addChild( die );

      // Posiciona dado no visualizador, segundo a posição do dado anterior a ele no arranjo de dados
      die.position.set( paddingX + dieIndex * die.width + dieIndex * marginX, pointsDisplayer.height * .5 - die.height * .5 );

      // Retorna visualizador de dados
      return pointsDisplayer;
    }
  }
}

/// Propriedades do protótipo
CombatBreakElement.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CombatBreakElement }
} );
