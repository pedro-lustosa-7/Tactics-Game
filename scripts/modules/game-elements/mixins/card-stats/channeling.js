// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const channeling = {};

/// Propriedades iniciais
Object.defineProperties( channeling, {
  // Sendas
  paths: {
    value: {
      metoth: {
        name: 'metoth', displayName: 'Metoth', skill: 0, baseSkill: 0, polarity: 'apolar'
      },
      enoth: {
        name: 'enoth', displayName: 'Enoth', skill: 0, baseSkill: 0, polarity: ''
      },
      powth: {
        name: 'powth', displayName: 'Powth', skill: 0, baseSkill: 0, polarity: 'apolar'
      },
      voth: {
        name: 'voth', displayName: 'Voth', skill: 0, baseSkill: 0, polarity: ''
      },
      faoth: {
        name: 'faoth', displayName: 'Faoth', skill: 0, baseSkill: 0, polarity: ''
      }
    },
    writable: true, enumerable: true
  },
  // Mana
  mana: {
    value: {
      base: {}, current: {}
    },
    writable: true, enumerable: true
  },
  // Define valores originais das habilidades de canalização
  setBaseSkill: {
    value: function () {
      // Definição dos valores originais
      for( let path in this.paths ) this.paths[ path ].baseSkill = this.paths[ path ].skill;
    },
    enumerable: true
  },
  // Monta seção renderizável com habilidades de canalização da carta
  build: {
    value: function () {
      // Identificadores
      var channelingContainer = new PIXI.Container(),
          textStyle = {
            fontName: m.assets.fonts.sourceSansPro.names.medium, fontSize: -16
          },
          channelingCaption = new PIXI.BitmapText( 'Canalização:', textStyle ),
          pathNames = Object.keys( this.paths ).filter( pathName => this.paths[ pathName ].skill ),
          pathIcons = pathNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.paths[ name ] ] ) ),
          pathTexts = pathNames.map( name => new PIXI.BitmapText( this.paths[ name ].skill.toString() ?? '–', textStyle ) ),
          channelingContainers = pathNames.map( name => new PIXI.Container() );

      // Inserção da legenda
      channelingContainer.addChild( channelingCaption );

      // Iteração por armas
      for( let i = 0, marginRight = 12; i < channelingContainers.length; i++ ) {
        // Captura último contedor de arma
        let previousContainer = channelingContainers[ i - 1 ];

        // Inserção dos elementos

        /// Arma em seu contedor
        channelingContainers[i].addChild( pathTexts[i], pathIcons[i] );

        /// Contedor da arma no contedor de luta
        channelingContainer.addChild( channelingContainers[i] );

        // Redimensionamento do ícone da arma
        pathIcons[i].scale.set( .18 );

        // Posicionamento dos elementos

        /// Ícone
        pathIcons[i].position.set( 0, channelingContainers[i].height * .5 - pathIcons[i].height * .5 );

        /// Texto
        pathTexts[i].position.set( pathIcons[i].width + 4, channelingContainers[i].height * .5 - pathTexts[i].height * .5 );

        /// Contedor da arma
        channelingContainers[i].position.x =
          previousContainer ? previousContainer.position.x + previousContainer.width + marginRight : channelingCaption.width + marginRight / 2;

        // Atribuição de propriedades

        /// Texto mostrado ao pairar o mouse no ícone
        pathIcons[i].hoverText = this.paths[ pathNames[i] ].displayName;

        //// Adendo ao texto para sendas polares
        if( [ 'positive', 'negative' ].includes( this.paths[ pathNames[i] ].polarity ) ) pathIcons[i].hoverText += ` (${this.paths[ pathNames[i] ].polarity})`;

        /// Texto mostrado ao pairar o mouse no valor a ladear ícone
        pathTexts[i].hoverText = `${this.mana.current[ pathNames[i] ]}/${this.mana.current.total[ pathNames[i] ]}`;
      }

      // Retorna contedor de luta
      return channelingContainer;
    },
    writable: true, enumerable: true
  },
  // Define configurações finais de canalização
  close: {
    value: function () {
      // Identificadores
      var [ paths, mana, totalMana ] = [ this.paths, this.mana, 0 ];

      // Validação
      if( m.gameWindow.developmentEnv )
        m.oAssert( Object.values( paths ).every( path => !path.skill || [ 'positive', 'apolar', 'negative' ].includes( path.polarity ) ) );

      // Determinação do mana das sendas
      for( let path in paths ) {
        // Determina o mana da senda
        mana.base[ path ] = mana.current[ path ] = paths[ path ].skill * 4;

        // Atualiza variável do mana total
        totalMana = Math.max( totalMana, mana.base[ path ] );
      }

      // Determinação do mana total
      mana.base.total = mana.current.total = totalMana;
    },
    writable: true, enumerable: true
  }
} );
