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
  }
} );
