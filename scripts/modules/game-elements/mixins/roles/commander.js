// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const commander = {};

/// Propriedades iniciais
Object.defineProperties( commander, {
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

          // Torna propriedade inexpandível
          Object.preventExtensions( targetObject[ property ] );
        }
      }
    } )(),
    writable: true, enumerable: true
  },
  // Ícones do comando
  icons: {
    value: {}, writable: true, enumerable: true
  },
  // Atribui valores ao escopo alvo
  setScope: {
    value: function ( scopeString, properties ) {
      // Identificadores
      var scope = scopeString.split( '.' ).reduce( ( accumulator, current ) => accumulator[ current ], this.scopes );

      // Atribuição de propriedades ao escopo alvo
      for( let property in properties ) {
        typeof scope[ property ] == 'object' ? Object.assign( scope[ property ], properties[ property ] ) : scope[ property ] = properties[ property ];
      }

      // Retorna escopo alvo
      return scope;
    },
    writable: true, enumerable: true
  },
  // Monta seção renderizável com comando da carta
  build: {
    value: function () {

    },
    writable: true, enumerable: true
  },
  // Define configurações finais de comandantes
  close: {
    value: function () {
      // Definição dos ícones de comando
      for( let race in this.scopes.race ) {
        // Nomes de propriedades espelham os do escopo de raça
        this.icons[ race ] = {};

        // Nome do ícone
        this.icons[ race ].name = 'dummy-icon';

        // Texto mostrado pelo ícone ao pairar o mouse sobre si
        this.icons[ race ].hoverText = '';
      }
    },
    writable: true, enumerable: true
  }
} );
