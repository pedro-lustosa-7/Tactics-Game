// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const attributes = {};

/// Propriedades iniciais
Object.defineProperties( attributes, {
  // Atributos originais
  base: {
    value: {}, writable: true, enumerable: true
  },
  // Atributos atuais
  current: {
    value: {}, writable: true, enumerable: true
  },
  // Ícones dos atributos
  icons: {
    value: {}, writable: true, enumerable: true
  },
  // Aumenta valor atual de atributo segundo íntegro passado
  increase: {
    value: function ( amount, attribute = 'health' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Atributos outros que a vida
      if( attribute != 'health' ) return this.current[ attribute ] = Math.min( this.current[ attribute ] + amount, 10 );

      // Vida
      amount = 1 + ( .05 * amount );
      return this.current[ attribute ] = Math.round( this.current[ attribute ] * amount );
    },
    writable: true, enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 1
  decrease: {
    value: function ( amount, attribute = 'health' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Atributos outros que a vida
      if( attribute != 'health' ) return this.current[ attribute ] = Math.max( this.current[ attribute ] - amount, 1 );

      // Vida
      amount = 1 - ( .05 * amount );
      return this.current[ attribute ] = Math.max( Math.round( this.current[ attribute ] * amount ), 1 );
    },
    writable: true, enumerable: true
  },
  // Aumenta valor atual de atributo, mas sem que ele ultrapasse seu valor original
  restore: {
    value: function ( amount, attribute = 'health' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Retorna valor original do atributo caso valor atual seja igual a ele ou maior
      if( this.current[ attribute ] >= this.base[ attribute ] ) return this.base[ attribute ];

      // Retorna valor atual do atributo após o aumento
      return this.current[ attribute ] = Math.min( this.current[ attribute ] + amount, this.base[ attribute ] );
    },
    writable: true, enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 0
  reduce: {
    value: function ( amount, attribute = 'health' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Retorna valor atual do atributo após a redução
      return this.current[ attribute ] = Math.max( this.current[ attribute ] - amount, 0 );
    },
    writable: true, enumerable: true
  },
  // Redefine valor atual de atributo para seu valor original
  reset: {
    value: function ( ...attributes ) {
      // Por padrão, aplica a função a todos os atributos atuais
      if( !attributes.length ) attributes = Object.keys( this.current.attributes );

      // Redefinição dos atributos alvos
      for( let attribute of attributes ) {
        if( m.gameWindow.developmentEnv ) m.oAssert( attribute in this.current );
        this.current[ attribute ] = this.base[ attribute ];
      }
    },
    writable: true, enumerable: true
  },
  // Monta seção renderizável com atributos da carta
  build: {
    value: function () {
      // Identificadores
      var attributesContainer = new PIXI.Container(),
          attributeNames = Object.keys( this.base ),
          attributeTexts = attributeNames.map(
            name => new PIXI.BitmapText( this.current[ name ].toString() ?? '–', {
              fontName: m.data.fonts.sourceSansPro.names.medium, fontSize: -16
            } )
          ),
          attributeIcons = attributeNames.map(
            name => new PIXI.Sprite( PIXI.utils.TextureCache[ this.icons[ name ].name ] )
          ),
          attributeContainers = attributeNames.map( name => new PIXI.Container() );

      // Iteração por atributos
      for( let i = 0, marginRight = 15; i < attributeNames.length; i++ ) {
        // Captura último contedor de atributo
        let previousContainer = attributeContainers[ i - 1 ];

        // Inserção dos elementos

        /// Atributo em seu contedor
        attributeContainers[i].addChild( attributeTexts[i], attributeIcons[i] );

        /// Contedor do atributo no contedor de atributos
        attributesContainer.addChild( attributeContainers[i] );

        // Redimensionamento do ícone do atributo
        attributeIcons[i].scale.set( .18 );

        // Posicionamento dos elementos

        /// Ícone
        attributeIcons[i].position.set( 0, attributeContainers[i].height * .5 - attributeIcons[i].height * .5 );

        /// Texto
        attributeTexts[i].position.set( attributeIcons[i].width + 5, attributeContainers[i].height * .5 - attributeTexts[i].height * .5 );

        /// Contedor do atributo
        attributeContainers[i].position.x = previousContainer ? previousContainer.position.x + previousContainer.width + marginRight : 0;
      }

      // Retorna contedor dos atributos
      return attributesContainer;
    },
    writable: true, enumerable: true
  }
} );
