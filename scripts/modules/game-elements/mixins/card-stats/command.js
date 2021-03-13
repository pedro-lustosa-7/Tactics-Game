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
      var commandRaces = Object.keys( this.scopes.race ).filter( name => this.scopes.race[ name ].max > 0 ),
          raceIcons = commandRaces.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.races[ name ] ] ) ),
          raceTexts = commandRaces.map( name =>
            new PIXI.BitmapText( creatures.filter( creature => creature.content.typeset.race == name ).length.toString(), textStyle )
          ),
          raceContainers = commandRaces.map( name => new PIXI.Container() );

      // Inserção da lengenda
      commandContainer.addChild( commandCaption );

      // Iteração por escopos
      for( let i = 0, marginRight = 12; i < commandRaces.length; i++ ) {
        // Captura último contedor do escopo
        let previousContainer = raceContainers[ i - 1 ];

        // Inserção dos elementos

        /// Escopo em seu contedor
        raceContainers[i].addChild( raceTexts[i], raceIcons[i] );

        /// Contedor do escopo no contedor do comando
        commandContainer.addChild( raceContainers[i] );

        // Redimensionamento do ícone do escopo
        raceIcons[i].scale.set( .18 );

        // Posicionamento dos elementos

        /// Ícone
        raceIcons[i].position.set( 0, raceContainers[i].height * .5 - raceIcons[i].height * .5 );

        /// Texto
        raceTexts[i].position.set( raceIcons[i].width + 4, raceContainers[i].height * .5 - raceTexts[i].height * .5 );

        /// Contedor do escopo
        raceContainers[i].position.x =
          previousContainer ? previousContainer.position.x + previousContainer.width + marginRight : commandCaption.width + marginRight;

        // Atribuição de propriedades

        /// Texto mostrado ao pairar o mouse no ícone
        raceIcons[i].hoverText = creatures.find( creature => creature.content.typeset.race == commandRaces[i] ).content.displayRace;

        /// Texto mostrado ao pairar o mouse no valor a ladear ícone
        raceTexts[i].hoverText =
          `Mínimo: ${ this.scopes.race[ commandRaces[i] ].min.toString() }\n` +
          `Máximo: ${ this.scopes.race[ commandRaces[i] ].max == Infinity ? '∞' : this.scopes.race[ commandRaces[i] ].max.toString() }`;
      }

      // Retorna contedor de comando
      return commandContainer;
    },
    writable: true, enumerable: true
  }
} );
