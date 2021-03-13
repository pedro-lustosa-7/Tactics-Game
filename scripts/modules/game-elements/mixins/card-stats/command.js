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
          // Por nome
          name: {
            maceman: {},
            swordman: {},
            axeman: {},
            spearman: {},
            slinger: {},
            bowman: {},
            crossbowman: {},
            theurgist: {},
            warlock: {},
            wizard: {},
            sorcerer: {}
          },
          // Por tipo
          type: {
            melee: {},
            ranged: {},
            magical: {}
          }
        },
        // Escopo da experiência
        experience: {
          // Por condição
          status: {
            rookie: {},
            regular: {},
            veteran: {},
            elite: {},
            novice: {},
            disciple: {},
            adept: {},
            master: {}
          },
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
          'creature': {},
          'race': {},
          'role.name': {},
          'role.type': {},
          'experience.status': {},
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
    value: function ( card ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( card.content.stats.command == this );

      // Identificadores

      /// Base
      var commandContainer = new PIXI.Container(),
          textStyle = {
            fontName: m.assets.fonts.sourceSansPro.names.medium, fontSize: -16
          },
          commandCaption = new PIXI.BitmapText( 'Comando:', textStyle ),
          creatures = card.deck.cards.creatures;

      /// Raças
      var raceContainer = new PIXI.Container(),
          commandRaces = Object.keys( this.scopes.race ).filter( name => this.scopes.race[ name ].max > 0 ),
          raceIcons = commandRaces.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.races[ name ] ] ) ),
          raceTexts = commandRaces.map( name =>
            new PIXI.BitmapText( creatures.filter( creature => creature.content.typeset.race == name ).length.toString(), textStyle )
          ),
          raceContainers = commandRaces.map( name => new PIXI.Container() );

      // Inserção da legenda
      commandContainer.addChild( commandCaption );

      // Inserção dos escopos nos contedores
      for( let scopeArray of [
        [ raceContainer, commandRaces, raceIcons, raceTexts, raceContainers, 'race' ]
      ] )
        buildScopeContainer.call( this, ...scopeArray );

      // Atribuição de propriedades

      /// Texto mostrado ao pairar o mouse nos ícones da raça
      raceIcons.forEach(
        ( icon, index ) => icon.hoverText ??= creatures.find( creature => creature.content.typeset.race == commandRaces[ index ] ).content.displayRace
      );

      // Retorna contedor de comando
      return commandContainer;

      function buildScopeContainer( scopeContainer, scopeNames, scopeIcons, scopeTexts, scopeContainers, scopePath ) {
        // Identificadores
        var scope = scopePath.split( '.' ).reduce( ( accumulator, current ) => accumulator[ current ], this.scopes ),
            scopeJoins = this.scopes.joins[ scopePath ];

        // Adiciona ao escopo alvo seus dados de junções, se pertinente
        if( scopeJoins.min > 0 || scopeJoins.max < Infinity ) {
          // Adição de dados a arranjos do escopo
          scopeIcons.push( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.joins ] ) );
          scopeTexts.push( new PIXI.BitmapText( ( scopeTexts.filter( text => text != 0 ).length - 1 ).toString(), textStyle ) );
          scopeContainers.push( new PIXI.Container() );

          // Para junções, definição do texto mostrado ao pairar o mouse em seu ícone
          scopeIcons[ scopeIcons.length - 1 ].hoverText = 'Junções';
        }

        // Iteração por nomes do escopo
        for( let i = 0, marginRight = 12; i < scopeContainers.length; i++ ) {
          // Captura último contedor de um nome do escopo
          let previousContainer = scopeContainers[ i - 1 ];

          // Inserção dos elementos

          /// Nome do escopo em seu contedor
          scopeContainers[i].addChild( scopeTexts[i], scopeIcons[i] );

          /// Contedor de um nome do escopo no contedor do escopo
          scopeContainer.addChild( scopeContainers[i] );

          /// Contedor do escopo no contedor do comando
          commandContainer.addChild( scopeContainer );

          // Redimensionamento do ícone de um nome do escopo
          scopeIcons[i].scale.set( .18 );

          // Posicionamento dos elementos

          /// Ícone
          scopeIcons[i].position.set( 0, scopeContainers[i].height * .5 - scopeIcons[i].height * .5 );

          /// Texto
          scopeTexts[i].position.set( scopeIcons[i].width + 4, scopeContainers[i].height * .5 - scopeTexts[i].height * .5 );

          /// Contedor de um nome do escopo
          scopeContainers[i].position.x =
            previousContainer ? previousContainer.position.x + previousContainer.width + marginRight : commandCaption.width + marginRight / 2;

          // Atribuição de propriedades

          /// Texto mostrado ao pairar o mouse no valor a ladear ícone
          scopeTexts[i].hoverText = scopeNames[i] ?
            ( `Mínimo: ${ scope[ scopeNames[i] ].min.toString() }\n` +
              `Máximo: ${ scope[ scopeNames[i] ].max == Infinity ? '∞' : scope[ scopeNames[i] ].max.toString() }`
            ) :
            ( `Mínimo: ${ scopeJoins.min.toString() }\n` +
              `Máximo: ${ scopeJoins.max == Infinity ? '∞' : scopeJoins.max.toString() }`
            );

          // Ocultamento dos contedores do escopo após o primeiro
          if( commandContainer.children.indexOf( scopeContainer ) > 1 ) scopeContainer.visible = false;
        }
      }
    },
    writable: true, enumerable: true
  }
} );
