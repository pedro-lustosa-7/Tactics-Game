// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const command = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Escopos do comando
    scopes: ( function () {
      // Identificadores
      var scopes = {
        // Escopo de criaturas
        creature: {
          // Escopo de raças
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
          // Escopo de tipos de atuação
          roleType: {
            melee: {},
            ranged: {},
            magical: {}
          },
          // Escopo de níveis de experiência
          experienceLevel: {
            1: {},
            2: {},
            3: {},
            4: {}
          }
        },
        // Escopo de equipamentos
        equipment: {
          // Escopo de categorias
          grade: {
            ordinary: {},
            masterpiece: {},
            artifact: {},
            relic: {}
          }
        },
        // Escopo de magias
        magic: {}
      },
      defaultAmount = {
        min: 0, max: Infinity
      };

      // Itera por superescopos
      for( let superScope in scopes ) {
        // Itera por subescopos
        for( let subScope in scopes[ superScope ] ) {
          // Atribui a propriedades de subescopos quantidade padrão de cartas
          Object.keys( scopes[ superScope ][ subScope ] ).forEach( key => scopes[ superScope ][ subScope ][ key ] = defaultAmount );
        }

        // Atribui a superescopo quantidade padrão de cartas
        scopes[ superScope ].total = defaultAmount;
      }

      // Retorna escopos
      return scopes;
    } )(),
    // Atribui valores aos escopos de comando
    setScopes: function ( scopes ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( scopes.constructor == Object );
        m.oAssert( Object.keys( scopes ).every( superScope => Object.keys( this.scopes ).includes( superScope ) ) );
        m.oAssert( Object.keys( scopes.creature ?? {} ).every( subScope => Object.keys( this.scopes.creature ).includes( subScope ) ) );
        m.oAssert( Object.keys( scopes.equipment ?? {} ).every( subScope => Object.keys( this.scopes.equipment ).includes( subScope ) ) );
        m.oAssert( Object.keys( scopes.magic ?? {} ).every( subScope => Object.keys( this.scopes.magic ).includes( subScope ) ) );

        // Para caso haja escopos de criaturas
        if( scopes.creature ) {
          m.oAssert(
            Object.keys( scopes.creature.race ?? {} ).every( value => Object.keys( this.scopes.creature.race ).includes( value ) )
          );
          m.oAssert(
            Object.keys( scopes.creature.roleType ?? {} ).every( value => Object.keys( this.scopes.creature.roleType ).includes( value ) )
          );
          m.oAssert(
            Object.keys( scopes.creature.experienceLevel ?? {} ).every( value => Object.keys( this.scopes.creature.experienceLevel ).includes( value ) )
          );
        }

        // Para caso haja escopos de equipamentos
        if( scopes.equipment ) {
          m.oAssert(
            Object.keys( scopes.equipment.grade ?? {} ).every( value => Object.keys( this.scopes.equipment.grade ).includes( value ) )
          );
        }
      }

      // Itera por escopos passados
      for( let superScope in scopes ) {
        // Atribuição de propriedades de superescopos
        if( scopes[ superScope ].total ) Object.assign( this.scopes[ superScope ].total, scopes[ superScope ].total );

        // Itera por subescopos
        for( let subScope in scopes[ superScope ] ) {
          // Filtra quantidade total de cartas
          if( subScope == 'total' ) continue;

          // Atribuição de propriedades de subescopos
          Object.keys( scopes[ superScope ][ subScope ] ).forEach(
            key => Object.assign( this.scopes[ superScope ][ subScope ][ key ], scopes[ superScope ][ subScope ][ key ] )
          );
        }
      }
    }
  }
};
