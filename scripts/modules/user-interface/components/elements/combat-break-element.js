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
            titleText: m.languages.keywords.getManeuver( attack.maneuver.name ),
            dieIcon: m.assets.images.icons.dices[ attacker.content.typeset.race ],
            availablePoints: attack.maneuverSource.currentPoints,
            assignedPoints: 0
          },
          defense: {
            titleText: m.languages.keywords.getManeuver( defense?.maneuver.name ),
            dieIcon: m.assets.images.icons.dices[ defender.content.typeset.race ],
            availablePoints: isDodgeDefense ? defenderAttributes.agility : defense?.maneuverSource.currentPoints ?? 0,
            assignedPoints: 0,
            isOutsideBody: !defense
          },
          attackModifiers: {
            titleText: combatBreakTexts.attackModifiers,
            dieIcon: m.assets.images.icons.dices[ attacker.content.typeset.race ],
            availablePoints: attackerAttributes.agility,
            assignedPoints: attack.maneuver.staticModifier
          },
          defenseModifiers: {
            titleText: combatBreakTexts.defenseModifiers,
            dieIcon: m.assets.images.icons.dices[ defender.content.typeset.race ],
            availablePoints: !defense || isDodgeDefense ? 0 : defenderAttributes.agility,
            assignedPoints: defense?.maneuver.staticModifier ?? 0
          }
        };

    // Itera por seções do corpo
    for( let sectionName in sectionObjects ) {
      // Identificadores
      let sectionObject = sectionObjects[ sectionName ],
          bodySection = bodySections[ sectionName ] = sectionObject.isOutsideBody ? new PIXI.Container() : elementBody.addChild( new PIXI.Container() ),
          sectionTitle = bodySection.title = bodySection.addChild( new PIXI.BitmapText( sectionObject.titleText + ':', titleStyle ) ),
          availablePoints = bodySection.availablePoints = bodySection.addChild( new PIXI.BitmapText( sectionObject.availablePoints.toString(), bodyStyle ) ),
          assignedPoints = bodySection.assignedPoints = bodySection.addChild( new PIXI.BitmapText( sectionObject.assignedPoints.toString(), bodyStyle ) ),
          minusArrow = bodySection.minusArrow = bodySection.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) ),
          plusArrow = bodySection.plusArrow = bodySection.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ) );

      //


    }
  }

  /// Formatação do elemento
  elementStyle: {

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
  }
}

/// Propriedades do protótipo
CombatBreakElement.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CombatBreakElement }
} );
