// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const command = {};

/// Propriedades iniciais
Object.defineProperties( command, {
  // Escopos do comando
  scopes: {
    value: ( function () {
      // Define escopos
      var scopes = {
        // Escopo da quantidade de criaturas
        creature: {},
        // Escopo da quantidade de equipamentos
        equipment: {},
        // Escopo da quantidade de magias
        magic: {},
        // Escopo das raças
        race: {
          human: {},
          orc: {},
          elf: {},
          dwarf: {},
          halfing: {},
          gnome: {},
          goblin: {},
          ogre: {}
        },
        // Escopo dos cargos
        role: {
          // Por tipo
          type: {
            melee: {},
            ranged: {},
            magical: {}
          }
        },
        // Escopo da experiência
        experience: {
          // Por nível
          level: {
            1: {},
            2: {},
            3: {},
            4: {}
          }
        },
        // Junções
        joins: {
          'race': {},
          'role.type': {},
          'experience.level': {}
        }
      };

      // Trata propriedades dos escopos
      adjustProperties( scopes, Object.keys( scopes ) );

      // Retorna escopos
      return scopes;

      // Trata propriedades dos escopos
      function adjustProperties( targetObject, propertiesArray ) {
        // Itera por propriedades
        for( let property of propertiesArray ) {
          // Captura propriedades da propriedade alvo, se existentes
          let subProperties = Object.keys( targetObject[ property ] );

          // Itera por propriedades da propriedade alvo
          if( subProperties.length ) adjustProperties( targetObject[ property ], subProperties )

          // Atribui à propriedade alvo as propriedades definidoras do escopo
          else targetObject[ property ] = {
            min: 0, max: Infinity
          }
        }
      }
    } )(),
    writable: true, enumerable: true
  },
  // Atribui valores ao escopo alvo
  setScope: {
    value: function ( scopeString, properties ) {
      // Identificadores
      var scope = scopeString.split( '.' ).reduce( ( accumulator, current ) => accumulator[ current ], this.scopes );

      // Atribuição de propriedades ao escopo alvo
      for( let property in properties )
        typeof scope[ property ] == 'object' ? Object.assign( scope[ property ], properties[ property ] ) : scope[ property ] = properties[ property ];

      // Retorna escopo alvo
      return scope;
    },
    writable: true, enumerable: true
  },
  // Monta seção renderizável com comando da carta
  build: {
    value: function * ( card, captionAtTop ) {
      // Identificadores
      var [ scope, scopeJoins, scopeContainer, scopeCaption, scopeNames, scopeIcons, scopeTexts, scopeContainers, scopePath, scopeIconsPath ] = [],
          textStyle = {
            fontName: m.assets.fonts.sourceSansPro.name, fontSize: -16
          },
          creatures = card.deck.cards.creatures;

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( card.content.stats.command == this );

      // Seção dos tipos primitivos

      /// Identificadores
      scope = this.scopes,
      scopeContainer = new PIXI.Container(),
      scopeCaption = new PIXI.BitmapText( 'Tipo Primitivo:', textStyle ),
      scopeNames = [ 'creature', 'equipment', 'magic' ].filter( name => scope[ name ].max > 0 ),
      scopeIcons = scopeNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.primitiveTypes[ name ] ] ) ),
      scopeTexts = scopeNames.map( name => new PIXI.BitmapText( card.deck.cards[ name + 's' ].length.toString(), textStyle ) ),
      scopeContainers = scopeNames.map( name => new PIXI.Container() );

      /// Elabora conteúdo renderizável
      buildScopeContainer();

      /// Definição do texto mostrado ao pairar o mouse nos ícones da seção do escopo
      scopeIcons.forEach( ( icon, index ) => icon.hoverText = m.displayTexts.getPrimitiveType( scopeNames[ index ] ) );

      /// Retorna contedor do escopo
      yield scopeContainer;

      // Seção da raça

      /// Identificadores
      [ scope, scopeJoins ] = [ this.scopes.race, this.scopes.joins.race ],
      [ scopePath, scopeIconsPath ] = [ 'race', 'races' ],
      scopeCaption = new PIXI.BitmapText( 'Raça:', textStyle );

      /// Define informações adicionais do escopo
      getCurrentScopeData();

      /// Elabora conteúdo renderizável
      buildScopeContainer();

      /// Definição do texto mostrado ao pairar o mouse nos ícones da seção do escopo
      scopeIcons.forEach( ( icon, index ) => icon.hoverText ??= m.displayTexts.getRace( scopeNames[ index ] ) );

      /// Retorna contedor do escopo
      yield scopeContainer;

      // Seção do tipo do cargo

      /// Identificadores
      [ scope, scopeJoins ] = [ this.scopes.role.type, this.scopes.joins[ 'role.type' ] ],
      [ scopePath, scopeIconsPath ] = [ 'role.type', 'roleTypes' ],
      scopeCaption = new PIXI.BitmapText( 'Tipo de Cargo:', textStyle );

      /// Define informações adicionais do escopo
      getCurrentScopeData();

      /// Elabora conteúdo renderizável
      buildScopeContainer();

      /// Definição do texto mostrado ao pairar o mouse nos ícones da seção
      scopeIcons.forEach( ( icon, index ) => icon.hoverText ??= m.displayTexts.getRoleType( scopeNames[ index ] ) );

      /// Retorna contedor da seção
      yield scopeContainer;

      // Seção do nível de experiência

      /// Identificadores
      [ scope, scopeJoins ] = [ this.scopes.experience.level, this.scopes.joins[ 'experience.level' ] ],
      [ scopePath, scopeIconsPath ] = [ 'experience.level', 'experienceLevels' ],
      scopeCaption = new PIXI.BitmapText( 'Nível de Experiência:', textStyle );

      /// Define informações adicionais do escopo
      getCurrentScopeData();

      /// Elabora conteúdo renderizável
      buildScopeContainer();

      /// Definição do texto mostrado ao pairar o mouse nos ícones da seção
      scopeIcons.forEach( ( icon, index ) => icon.hoverText ??= m.displayTexts.getExperienceLevel( scopeNames[ index ] ) );

      /// Retorna contedor da seção
      return scopeContainer;

      // Define informações do escopo atual
      function getCurrentScopeData() {
        // Identificadores
        var scopePathArray = scopePath.split( '.' ),
            creatureValues = creatures.map( creature => scopePathArray.reduce( ( accumulator, current ) => accumulator[ current ], creature.content.typeset ) );

        // Atribuição de valores do escopo
        scopeContainer = new PIXI.Container(),
        scopeNames = Object.keys( scope ).filter( name => scope[ name ].max > 0 ),
        scopeIcons = scopeNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons[ scopeIconsPath ][ name ] ] ) ),
        scopeTexts = scopeNames.map( name => new PIXI.BitmapText( creatureValues.filter( value => value == name ).length.toString(), textStyle ) ),
        scopeContainers = scopeNames.map( name => new PIXI.Container() );
      }

      // Elabora seção do escopo atual
      function buildScopeContainer() {
        // Inserção da legenda
        scopeContainer.addChild( scopeCaption );

        // Adiciona ao escopo alvo seus dados de junções, se pertinente
        if( scopeJoins?.min > 0 || scopeJoins?.max < Infinity ) {
          // Adição de dados a arranjos do escopo
          scopeIcons.push( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.joins ] ) );
          scopeTexts.push( new PIXI.BitmapText( ( scopeTexts.filter( text => text != 0 ).length - 1 ).toString(), textStyle ) );
          scopeContainers.push( new PIXI.Container() );

          // Para junções, definição do texto mostrado ao pairar o mouse em seu ícone
          scopeIcons[ scopeIcons.length - 1 ].hoverText = 'Junções';
        }

        // Iteração por componentes do escopo
        for( let i = 0, margin = 10; i < scopeContainers.length; i++ ) {
          // Captura último contedor de um componente do escopo
          let previousContainer = scopeContainers[ i - 1 ];

          // Inserção dos elementos

          /// Componente do escopo em seu contedor
          scopeContainers[i].addChild( scopeTexts[i], scopeIcons[i] );

          /// Contedor de um componente do escopo no contedor do escopo
          scopeContainer.addChild( scopeContainers[i] );

          // Redimensionamento do ícone de um componente do escopo
          scopeIcons[i].scale.set( .18 );

          // Posicionamento dos elementos

          /// Ícone
          scopeIcons[i].position.set( 0, scopeContainers[i].height * .5 - scopeIcons[i].height * .5 );

          /// Texto
          scopeTexts[i].position.set( scopeIcons[i].width + 4, scopeContainers[i].height * .5 - scopeTexts[i].height * .5 );

          /// Contedor de um componente do escopo
          captionAtTop ?
            scopeContainers[i].position.set(
              previousContainer ? previousContainer.position.x + previousContainer.width + margin : 0,
              scopeCaption.height + margin / 2
            ) :
            scopeContainers[i].position.x =
              previousContainer ? previousContainer.position.x + previousContainer.width + margin : scopeCaption.width + margin;

          // Atribuição de propriedades

          /// Texto mostrado ao pairar o mouse no valor a ladear ícone
          scopeTexts[i].hoverText = scopeNames[i] ?
            ( `Mínimo: ${ scope[ scopeNames[i] ].min.toString() }\n` +
              `Máximo: ${ scope[ scopeNames[i] ].max == Infinity ? '∞' : scope[ scopeNames[i] ].max.toString() }`
            ) :
            ( `Mínimo: ${ scopeJoins.min.toString() }\n` +
              `Máximo: ${ scopeJoins.max == Infinity ? '∞' : scopeJoins.max.toString() }`
            );
        }
      }
    },
    writable: true, enumerable: true
  }
} );
