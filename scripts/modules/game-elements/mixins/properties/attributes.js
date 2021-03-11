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
  // Define configurações finais de atributos
  close: {
    value: function () {
      // Definição dos atributos originais da carta
      Object.oAssign( this.base, this.current );

      // Definição dos ícones dos atributos
      for( let attribute in this.base ) {
        // Nomes de propriedades espelham os dos atributos originais
        this.icons[ attribute ] = {};

        // Nome do ícone
        this.icons[ attribute ].name = 'dummy-icon';

        // Texto mostrado pelo ícone ao pairar o mouse sobre si
        this.icons[ attribute ].hoverText = this.getDisplayName( attribute );
      }
    },
    writable: true, enumerable: true
  },
  // Retorna nome renderizável do atributo
  getDisplayName: {
    value: function ( attribute ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( attribute in this.base );

      // Retorno do nome do atributo
      switch( attribute ) {
        case 'health':
          return 'Vida';
        case 'initiative':
          return 'Iniciativa';
        case 'stamina':
          return 'Vigor';
        case 'agility':
          return 'Agilidade';
        case 'will':
          return 'Vontade';
      }
    },
    writable: true, enumerable: true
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
          textStyle = {
            fontName: m.data.fonts.sourceSansPro.names.medium, fontSize: -16
          },
          attributesCaption = new PIXI.BitmapText( 'Atributos:', textStyle ),
          attributeNames = Object.keys( this.base ),
          attributeTexts = attributeNames.map( name => new PIXI.BitmapText( this.current[ name ].toString() ?? '–', textStyle ) ),
          attributeIcons = attributeNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ this.icons[ name ].name ] ) ),
          attributeContainers = attributeNames.map( name => new PIXI.Container() );

      // Inserção da lengenda
      attributesContainer.addChild( attributesCaption );

      // Iteração por atributos
      for( let i = 0, marginRight = 12; i < attributeNames.length; i++ ) {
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
        attributeTexts[i].position.set( attributeIcons[i].width + 4, attributeContainers[i].height * .5 - attributeTexts[i].height * .5 );

        /// Contedor do atributo
        attributeContainers[i].position.x =
          previousContainer ? previousContainer.position.x + previousContainer.width + marginRight : attributesCaption.width + marginRight;

        // Atribuição de propriedades

        /// Texto mostrado pelo valor do atributo ao pairar o mouse sobre si
        attributeTexts[i].hoverText = this.base[ attributeNames[i] ].toString();
      }

      // Retorna contedor dos atributos
      return attributesContainer;
    },
    writable: true, enumerable: true
  }
} );
