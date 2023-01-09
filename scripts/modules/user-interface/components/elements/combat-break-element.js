// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CombatBreakElement = function ( config = {} ) {
  // Iniciação de propriedades
  CombatBreakElement.init( this );

  // Identificadores
  var { attacker, defender } = config,
      elementBody = this.body,
      bodySections = elementBody.sections;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ attacker, defender ].every( being => being instanceof m.Being ) );
    m.oAssert( ![ m.Tulpa, m.Angel ].some( constructor => attacker instanceof constructor ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Conteúdo do elemento
  elementContent: {
    // Identificadores
    let sectionObjects = {
      attack: {
        dieIcon: m.assets.images.icons.dices[ attacker.content.typeset.race ]
      },
      defense: {
        dieIcon: m.assets.images.icons.dices[ defender.content.typeset.race ]
      },
      attackModifiers: {
        dieIcon: m.assets.images.icons.dices[ attacker.content.typeset.race ]
      },
      defenseModifiers: {
        dieIcon: m.assets.images.icons.dices[ defender.content.typeset.race ]
      }
    };

    // Itera por seções do corpo
    for( let sectionName in sectionObjects ) {
      // Identificadores
      let sectionObject = sectionObjects[ sectionName ],
          bodySection = bodySections[ sectionName ] = elementBody.addChild( new PIXI.Graphics() );

      //


    }
  }

  // Inserção dos componentes do elemento
  this.addChild( elementBody );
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
