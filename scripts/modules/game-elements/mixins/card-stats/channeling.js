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
        name: 'metoth', skill: 0, baseSkill: 0, polarity: 'apolar'
      },
      enoth: {
        name: 'enoth', skill: 0, baseSkill: 0, polarity: ''
      },
      powth: {
        name: 'powth', skill: 0, baseSkill: 0, polarity: 'apolar'
      },
      voth: {
        name: 'voth', skill: 0, baseSkill: 0, polarity: ''
      },
      faoth: {
        name: 'faoth', skill: 0, baseSkill: 0, polarity: ''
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
    value: function ( captionAtTop = false ) {
      // Identificadores
      var channelingContainer = new PIXI.Container(),
          textStyle = {
            fontName: m.assets.fonts.sourceSansPro.name, fontSize: -16
          },
          channelingCaption = new PIXI.BitmapText( 'Canalização:', textStyle ),
          pathNames = Object.keys( this.paths ).filter( pathName => this.paths[ pathName ].skill ),
          pathIcons = pathNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.paths[ name ] ] ) ),
          pathTexts = pathNames.map( name => new PIXI.BitmapText( this.paths[ name ].skill.toString() ?? '–', textStyle ) ),
          channelingContainers = pathNames.map( name => new PIXI.Container() );

      // Inserção da legenda
      channelingContainer.addChild( channelingCaption );

      // Iteração por sendas
      for( let i = 0, margin = 10; i < channelingContainers.length; i++ ) {
        // Captura último contedor de senda
        let previousContainer = channelingContainers[ i - 1 ];

        // Inserção dos elementos

        /// Senda em seu contedor
        channelingContainers[i].addChild( pathTexts[i], pathIcons[i] );

        /// Contedor da senda no contedor de canalização
        channelingContainer.addChild( channelingContainers[i] );

        // Redimensionamento do ícone da senda
        pathIcons[i].scale.set( .18 );

        // Posicionamento dos elementos

        /// Ícone
        pathIcons[i].position.set( 0, channelingContainers[i].height * .5 - pathIcons[i].height * .5 );

        /// Texto
        pathTexts[i].position.set( pathIcons[i].width + 4, channelingContainers[i].height * .5 - pathTexts[i].height * .5 );

        /// Contedor da senda
        captionAtTop ?
          channelingContainers[i].position.set(
            previousContainer ? previousContainer.position.x + previousContainer.width + margin : 0,
            channelingCaption.height + margin / 2
          ) :
          channelingContainers[i].position.x =
            previousContainer ? previousContainer.position.x + previousContainer.width + margin : channelingCaption.width + margin;

        // Atribuição de propriedades

        /// Texto mostrado ao pairar o mouse no ícone
        pathIcons[i].hoverText = m.displayTexts.getPath( this.paths[ pathNames[i] ] );

        //// Adendo ao texto para sendas polares
        if( [ 'positive', 'negative' ].includes( this.paths[ pathNames[i] ].polarity ) )
          pathIcons[i].hoverText += ` (${ m.displayTexts.getPolarity( this.paths[ pathNames[i] ].polarity ) })`;

        /// Texto mostrado ao pairar o mouse no valor a ladear ícone
        pathTexts[i].hoverText = `${ this.mana.current[ pathNames[i] ] }/${ this.mana.current.total[ pathNames[i] ] }`;
      }

      // Retorna contedor de canalização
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
