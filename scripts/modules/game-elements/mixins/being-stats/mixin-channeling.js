// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const mixinChanneling = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Sendas
    paths: {
      metoth: {
        name: 'metoth', raceSkill: 0, skill: 0, polarity: 'apolar', spells: []
      },
      enoth: {
        name: 'enoth', raceSkill: 0, skill: 0, polarity: '', spells: []
      },
      powth: {
        name: 'powth', raceSkill: 0, skill: 0, polarity: 'apolar', spells: []
      },
      voth: {
        name: 'voth', raceSkill: 0, skill: 0, polarity: '', spells: []
      },
      faoth: {
        name: 'faoth', raceSkill: 0, skill: 0, polarity: '', spells: []
      }
    },
    // Mana
    mana: {
      // Mana original
      base: {},
      // Mana atual
      current: {},
      /// Mana atribuído
      assigned: 0,
      // Aumenta valor atual de mana de uma senda, mas sem que ele ultrapasse seu valor original
      restore: function ( number, path ) {
        // Identificadores
        var [ defaultLimit, formerValue ] = [ this.base[ path ], this.current[ path ] ],
            manaEvent = 'mana' + path[0].toUpperCase() + path.slice( 1 );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( path in this.current );
          m.oAssert( path != 'total' );
          m.oAssert( number >= 0 );
          m.oAssert( Number.isInteger( number ) );
        }

        // Não executa função caso mana já esteja em seu limite
        if( formerValue >= defaultLimit ) return formerValue;

        // Não executa função caso valor da mudança seja 0
        if( !number ) return formerValue;

        // Sinaliza início da mudança de mana
        if( sourceCard._events ) m.events.cardContentStart[ manaEvent ].emit( sourceCard, { method: 'restore', path: path, number: number } );

        // Restaura valor do mana da senda
        this.current[ path ] = Math.min( formerValue + number, defaultLimit );

        // Restaura valor do mana total
        this.current.total = Object.values( this.current ).reduce( ( accumulator, current ) => Math.max( accumulator, current ) );

        // Sinaliza fim da mudança de mana
        if( sourceCard._events ) m.events.cardContentEnd[ manaEvent ].emit( sourceCard, { method: 'restore', path: path, formerValue: formerValue } );

        // Retorna mana alvo
        return this.current[ path ];
      },
      // Diminui valor atual de mana de uma senda segundo íntegro passado, até o valor mínimo de 0
      reduce: function ( number, path ) {
        // Identificadores
        var [ defaultLimit, formerValue ] = [ 0, this.current[ path ] ],
            manaEvent = 'mana' + path[0].toUpperCase() + path.slice( 1 );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( path in this.current );
          m.oAssert( path != 'total' );
          m.oAssert( number >= 0 );
          m.oAssert( Number.isInteger( number ) );
        }

        // Não executa função caso mana já esteja em seu limite
        if( formerValue <= defaultLimit ) return formerValue;

        // Não executa função caso valor da mudança seja 0
        if( !number ) return formerValue;

        // Sinaliza início da mudança de mana
        if( sourceCard._events ) m.events.cardContentStart[ manaEvent ].emit( sourceCard, { method: 'reduce', path: path, number: number } );

        // Reduz valor do mana da senda
        this.current[ path ] = Math.max( formerValue - number, defaultLimit );

        // Reduz valor do mana total
        this.current.total = Math.max( this.current.total - Math.min( formerValue, number ), defaultLimit );

        // Atualiza mana disponível das sendas
        for( let manaPath in this.current ) this.current[ manaPath ] = Math.min( this.current[ manaPath ], this.current.total );

        // Sinaliza fim da mudança de mana
        if( sourceCard._events ) m.events.cardContentEnd[ manaEvent ].emit( sourceCard, { method: 'reduce', path: path, formerValue: formerValue } );

        // Retorna mana alvo
        return this.current[ path ];
      },
      // Redefine valor atual de mana das sendas alvos para seu valor original
      reset: function ( ...paths ) {
        // Por padrão, aplica a função a todo o mana das sendas
        if( !paths.length ) paths = Object.keys( this.current );

        // Redefinição do mana das sendas alvos
        for( let path of paths ) {
          // Identificadores
          var [ defaultLimit, formerValue ] = [ this.base[ path ], this.current[ path ] ],
              manaEvent = 'mana' + path[0].toUpperCase() + path.slice( 1 );

          // Validação
          if( m.app.isInDevelopment ) m.oAssert( path in this.current );

          // Filtra mana total
          if( path == 'total' ) continue;

          // Filtra sendas cujo mana já está em seu limite
          if( formerValue == defaultLimit ) continue;

          // Sinaliza início da mudança de mana
          if( sourceCard._events ) m.events.cardContentStart[ manaEvent ].emit( sourceCard, { method: 'reset', path: path } );

          // Redefine mana alvo
          this.current[ path ] = defaultLimit;

          // Atualiza mana total
          this.current.total = Math.max( this.current[ path ], this.current.total );

          // Sinaliza fim da mudança de mana
          if( sourceCard._events ) m.events.cardContentEnd[ manaEvent ].emit( sourceCard, { method: 'reset', path: path, formerValue: formerValue } );
        }

        // Retorna mana atual das sendas
        return this.current;
      }
    },
    // Retorna todas as magias pertencidas pela carta alvo
    getOwnedSpells: function () {
      return Object.values( this.paths ).flatMap( path => path.spells );
    }
  }
};

// Métodos não configuráveis de 'mixinChanneling'
Object.defineProperties( mixinChanneling, {
  // Define configurações finais de canalização para o canalizador passado
  close: {
    value: function ( channeler ) {
      // Identificadores
      var { paths, mana } = channeler.content.stats.combativeness.channeling;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( channeler instanceof m.Being );
        m.oAssert( Object.values( paths ).every( path => path.skill >= 0 && path.skill <= 5 ) );
        m.oAssert( Object.values( paths ).every( path => !path.skill || [ 'positive', 'apolar', 'negative' ].includes( path.polarity ) ) );
      }

      // Determinação do mana das sendas
      for( let path in paths ) mana.base[ path ] = mana.current[ path ] = paths[ path ].skill * 4;

      // Determinação do mana total
      mana.base.total = mana.current.total = Object.values( mana.base ).reduce( ( accumulator, current ) => Math.max( accumulator, current ) );

      // Encerra função caso canalizador não seja um humanoide
      if( !( channeler instanceof m.Humanoid ) ) return;

      // Caso canalizador seja um vothe, atribui capacidade de convocar
      if( paths.voth.skill ) Object.oAssignByCopy( channeler, m.mixinSummonable.call( channeler ) );

      // Para caso canalizador seja um powthe
      if( paths.powth.skill ) {
        // Identificadores
        let channelerManeuvers = channeler.content.stats.effectivity.maneuvers;

        // Atribuição de manobra 'Raio de Mana' às manobras naturais do canalizador
        for( let key of [ 'base', 'current' ] ) channelerManeuvers.natural[ key ].attacks.unshift( new m.ManeuverManaBolt() );

        // Atualização das fontes de manobras do canalizador, para que possivelmente contemplem manobra adicionada
        for( let rank of [ 'primary', 'secondary' ] ) {
          // Filtra fontes de manobras com equipamentos
          if( channelerManeuvers[ rank ].source ) continue;

          // Atualiza fonte de manobras alvo
          channelerManeuvers.change( rank, 'natural' );
        }
      }
    }
  }
} );
