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
      scopeStats = {
        min: 0, max: Infinity
      };

      // Itera por superescopos
      for( let superScope in scopes ) {
        // Itera por subescopos
        for( let subScope in scopes[ superScope ] ) {
          // Atribui a propriedades de subescopos as estatísticas de escopo
          Object.keys( scopes[ superScope ][ subScope ] ).forEach( key => scopes[ superScope ][ subScope ][ key ] = scopeStats );
        }

        // Atribui a superescopo as estatísticas de escopo
        scopes[ superScope ].total = scopeStats;

        // Adiciona a estatísticas de escopo de superescopos propriedade para restrições especiais
        scopes[ superScope ].total.constraint = null;
      }

      // Salva valor original do escopo de quantidade máxima de humanos
      scopes.creature.race.human.baseMax = scopes.creature.race.human.max;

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
          // Filtra escopo do total de cartas
          if( subScope == 'total' ) continue;

          // Atribuição de propriedades de subescopos
          Object.keys( scopes[ superScope ][ subScope ] ).forEach(
            key => Object.assign( this.scopes[ superScope ][ subScope ][ key ], scopes[ superScope ][ subScope ][ key ] )
          );
        }
      }

      // Ajusta valor original do escopo de quantidade máxima de humanos
      this.scopes.creature.race.human.baseMax = this.scopes.creature.race.human.max;
    },
    // Ajusta quantidade máxima de humanos no comando segundo quantidade acima da mínima de outras criaturas
    adjustMaxHumans: function ( eventData = {} ) {
      // Identificadores
      var raceScope = this.scopes.creature.race,
          { eventType, eventPhase, cards } = eventData;

      // Não executa função caso quantidade máxima de humanos seja por padrão nula
      if( !raceScope.human.max ) return false;

      // Redefine quantidade máxima de humanos para o valor original caso o comandante esteja para ser removido do baralho atual
      if( eventPhase == 'start' && eventType == 'remove' && cards?.includes( sourceCard ) ) return raceScope.human.max = raceScope.human.baseMax;

      // Captura incremento a ser adicionado à quantidade máxima de humanos
      let increment = ( function () {
            // Identificadores
            var increment = 0,
                targetRaces = Object.keys( raceScope ).filter( race => raceScope[ race ].max && race != 'human' );

            // Itera por raças passíveis de incrementarem a quantidade máxima de humanos
            for( let race of targetRaces ) {
              // Identificadores
              let raceAmount = sourceCard.deck?.cards.creatures.filter( card => card.content.typeset.race == race ).length ?? 0,
                  amountAboveMin = raceAmount - raceScope[ race ].min;

              // Ajusta incremento com base na diferença entre quantidade atual da raça alvo e sua quantidade mínima
              increment += amountAboveMin >= 5 ? 3 : amountAboveMin >= 3 ? 2 : amountAboveMin >= 1 ? 1 : 0;
            }

            // Retorna incremento a ser adiciono
            return increment;
          } ).call( this );

      // Retorna valor ajustado da quantidade máxima de humanos no comando
      return raceScope.human.max = raceScope.human.baseMax + increment;
    }
  }
};
