// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const fighting = {};

/// Propriedades iniciais
Object.defineProperties( fighting, {
  // Armas
  weapons: {
    value: {
      unarmed: {
        name: 'unarmed', displayName: 'Desarmado', skill: 5, type: 'melee'
      },
      club: {
        name: 'club', displayName: 'Clavas', skill: 4, type: 'melee'
      },
      sword: {
        name: 'sword', displayName: 'Espadas', skill: 2, type: 'melee'
      },
      axe: {
        name: 'axe', displayName: 'Machados', skill: 3, type: 'melee'
      },
      spear: {
        name: 'spear', displayName: 'Lanças', skill: 4, type: 'melee'
      },
      shield: {
        name: 'shield', displayName: 'Escudos', skill: 3, type: 'melee'
      },
      sling: {
        name: 'sling', displayName: 'Fundas', skill: 1, type: 'ranged'
      },
      bow: {
        name: 'bow', displayName: 'Arcos', skill: 2, type: 'ranged'
      },
      crossbow: {
        name: 'crossbow', displayName: 'Bestas', skill: 4, type: 'ranged'
      }
    },
    writable: true, enumerable: true
  },
  // Ícones das armas
  icons: {
    value: {}, writable: true, enumerable: true
  },
  // Define configurações finais de lutadores
  close: {
    value: function () {
      // Definição dos ícones de luta
      for( let weapon in this.weapons ) {
        // Nomes de propriedades espelham os das armas
        this.icons[ weapon ] = {};

        // Nome do ícone
        this.icons[ weapon ].name = 'dummy-icon';

        // Texto mostrado pelo ícone ao pairar o mouse sobre si
        this.icons[ weapon ].hoverText = this.weapons[ weapon ].displayName;
      }
    },
    writable: true, enumerable: true
  },
  // Aumenta habilidade em arma segundo íntegro passado, até valor máximo de 10
  increase: {
    value: function ( amount, weapon ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( weapon in this.weapons );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Aumento da habilidade
      return this.weapons[ weapon ].skill = Math.min( this.weapons[ weapon ].skill + amount, 10 );
    },
    writable: true, enumerable: true
  },
  // Diminui habilidade em arma segundo íntegro passado, até valor mínimo de 1
  decrease: {
    value: function ( amount, weapon ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( weapon in this.weapons );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Diminuição da habilidade
      return this.weapons[ weapon ].skill = Math.max( this.weapons[ weapon ].skill - amount, 1 );
    },
    writable: true, enumerable: true
  },
  // Monta seção renderizável com habilidades de luta da carta
  build: {
    value: function () {
      // Identificadores
      var fightingContainer = new PIXI.Container(),
          textStyle = {
            fontName: m.data.fonts.sourceSansPro.names.medium, fontSize: -16
          },
          fightingCaption = new PIXI.BitmapText( 'Luta:', textStyle ),
          weaponNames = Object.keys( this.weapons ),
          weaponTexts = weaponNames.map( name => new PIXI.BitmapText( this.weapons[ name ].skill.toString() ?? '–', textStyle ) ),
          weaponIcons = weaponNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ this.icons[ name ].name ] ) ),
          fightingContainers = weaponNames.map( name => new PIXI.Container() );

      // Inserção da lengenda
      fightingContainer.addChild( fightingCaption );

      // Iteração por armas
      for( let i = 0, marginRight = 12; i < weaponNames.length; i++ ) {
        // Captura último contedor de arma
        let previousContainer = fightingContainers[ i - 1 ];

        // Inserção dos elementos

        /// Arma em seu contedor
        fightingContainers[i].addChild( weaponTexts[i], weaponIcons[i] );

        /// Contedor da arma no contedor de luta
        fightingContainer.addChild( fightingContainers[i] );

        // Redimensionamento do ícone da arma
        weaponIcons[i].scale.set( .18 );

        // Posicionamento dos elementos

        /// Ícone
        weaponIcons[i].position.set( 0, fightingContainers[i].height * .5 - weaponIcons[i].height * .5 );

        /// Texto
        weaponTexts[i].position.set( weaponIcons[i].width + 4, fightingContainers[i].height * .5 - weaponTexts[i].height * .5 );

        /// Contedor da arma
        fightingContainers[i].position.x =
          previousContainer ? previousContainer.position.x + previousContainer.width + marginRight : fightingCaption.width + marginRight;

        // Atribuição de propriedades

        /// Texto mostrado pelo valor de habilidade com arma ao pairar o mouse sobre si
        weaponTexts[i].hoverText = this.weapons[ weaponNames[i] ].skill.toString();
      }

      // Retorna contedor de luta
      return fightingContainer;
    },
    writable: true, enumerable: true
  }
} );
