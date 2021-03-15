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
        name: 'unarmed', skill: 5, baseSkill: 0, type: 'melee'
      },
      club: {
        name: 'club', skill: 4, baseSkill: 0, type: 'melee'
      },
      sword: {
        name: 'sword', skill: 2, baseSkill: 0, type: 'melee'
      },
      axe: {
        name: 'axe', skill: 3, baseSkill: 0, type: 'melee'
      },
      spear: {
        name: 'spear', skill: 4, baseSkill: 0, type: 'melee'
      },
      shield: {
        name: 'shield', skill: 3, baseSkill: 0, type: 'melee'
      },
      sling: {
        name: 'sling', skill: 1, baseSkill: 0, type: 'ranged'
      },
      bow: {
        name: 'bow', skill: 2, baseSkill: 0, type: 'ranged'
      },
      crossbow: {
        name: 'crossbow', skill: 4, baseSkill: 0, type: 'ranged'
      }
    },
    writable: true, enumerable: true
  },
  // Define valores originais das habilidades de luta
  setBaseSkill: {
    value: function () {
      // Definição dos valores originais
      for( let weapon in this.weapons ) this.weapons[ weapon ].baseSkill = this.weapons[ weapon ].skill;
    },
    enumerable: true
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
    value: function ( captionAtTop = false ) {
      // Identificadores
      var fightingContainer = new PIXI.Container(),
          textStyle = {
            fontName: m.assets.fonts.sourceSansPro.name, fontSize: -16
          },
          fightingCaption = new PIXI.BitmapText( 'Luta:', textStyle ),
          weaponNames = Object.keys( this.weapons ),
          weaponIcons = weaponNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.weapons[ name ] ] ) ),
          weaponTexts = weaponNames.map( name => new PIXI.BitmapText( this.weapons[ name ].skill.toString() ?? '–', textStyle ) ),
          fightingContainers = weaponNames.map( name => new PIXI.Container() );

      // Inserção da legenda
      fightingContainer.addChild( fightingCaption );

      // Iteração por armas
      for( let i = 0, margin = 10; i < fightingContainers.length; i++ ) {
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
        captionAtTop ?
          fightingContainers[i].position.set(
            previousContainer ? previousContainer.position.x + previousContainer.width + margin : 0,
            fightingCaption.height + margin / 2
          ) :
          fightingContainers[i].position.x =
            previousContainer ? previousContainer.position.x + previousContainer.width + margin : fightingCaption.width + margin;

        // Atribuição de propriedades

        /// Texto mostrado ao pairar o mouse no ícone
        weaponIcons[i].hoverText = m.displayTexts.getWeapon( this.weapons[ weaponNames[i] ] );

        /// Texto mostrado ao pairar o mouse no valor a ladear ícone
        weaponTexts[i].hoverText = this.weapons[ weaponNames[i] ].baseSkill.toString();
      }

      // Retorna contedor de luta
      return fightingContainer;
    },
    writable: true, enumerable: true
  }
} );
