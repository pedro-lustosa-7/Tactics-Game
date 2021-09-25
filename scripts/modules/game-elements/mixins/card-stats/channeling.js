// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const channeling = {};

/// Propriedades iniciais
Object.defineProperties( channeling, {
  // Sendas
  paths: {
    value: {
      metoth: {
        name: 'metoth', skill: 0, baseSkill: 0, polarity: 'apolar', magics: []
      },
      enoth: {
        name: 'enoth', skill: 0, baseSkill: 0, polarity: '', magics: []
      },
      powth: {
        name: 'powth', skill: 0, baseSkill: 0, polarity: 'apolar', magics: []
      },
      voth: {
        name: 'voth', skill: 0, baseSkill: 0, polarity: '', magics: []
      },
      faoth: {
        name: 'faoth', skill: 0, baseSkill: 0, polarity: '', magics: []
      }
    },
    writable: true, enumerable: true
  },
  // Mana
  mana: {
    value: {
      // Mana original
      base: {},
      // Mana atual
      current: {},
      // Carta detentora do mana
      source: null,
      // Aumenta valor atual de mana de uma senda, mas sem que ele ultrapasse seu valor original
      restore: function ( amount, path ) {
        // Identificadores
        var [ defaultLimit, formerValue ] = [ this.base[ path ], this.current[ path ] ],
            manaEvent = 'mana' + path[0].toUpperCase() + path.slice( 1 );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( path in this.current );
          m.oAssert( path != 'total' );
          m.oAssert( amount >= 0 );
          m.oAssert( Number.isInteger( amount ) );
        }

        // Não executa função caso mana já esteja em seu limite
        if( formerValue >= defaultLimit ) return formerValue;

        // Sinaliza início da mudança de mana
        if( this.source._events ) m.events.cardContentStart[ manaEvent ].emit( this.source, { method: 'restore', path: path, newValue: amount } );

        // Restaura valor do mana da senda
        this.current[ path ] = Math.min( formerValue + amount, defaultLimit );

        // Restaura valor do mana total
        this.current.total = Object.values( this.current ).reduce( ( accumulator, current ) => Math.max( accumulator, current ) );

        // Sinaliza fim da mudança de mana
        if( this.source._events ) m.events.cardContentEnd[ manaEvent ].emit( this.source, { method: 'restore', path: path, formerValue: formerValue } );

        // Retorna mana alvo
        return this.current[ path ];
      },
      // Diminui valor atual de mana de uma senda segundo íntegro passado, até o valor mínimo de 0
      reduce: function ( amount, path ) {
        // Identificadores
        var [ defaultLimit, formerValue ] = [ 0, this.current[ path ] ],
            manaEvent = 'mana' + path[0].toUpperCase() + path.slice( 1 );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( path in this.current );
          m.oAssert( path != 'total' );
          m.oAssert( amount >= 0 );
          m.oAssert( Number.isInteger( amount ) );
        }

        // Não executa função caso mana já esteja em seu limite
        if( formerValue <= defaultLimit ) return formerValue;

        // Sinaliza início da mudança de mana
        if( this.source._events ) m.events.cardContentStart[ manaEvent ].emit( this.source, { method: 'reduce', path: path, newValue: amount } );

        // Reduz valor do mana da senda
        this.current[ path ] = Math.max( formerValue - amount, defaultLimit );

        // Reduz valor do mana total
        this.current.total = Math.max( this.current.total - Math.min( formerValue, amount ), defaultLimit );

        // Atualiza mana disponível das sendas
        for( let manaPath in this.current ) this.current[ manaPath ] = Math.min( this.current[ manaPath ], this.current.total );

        // Sinaliza fim da mudança de mana
        if( this.source._events ) m.events.cardContentEnd[ manaEvent ].emit( this.source, { method: 'reduce', path: path, formerValue: formerValue } );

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
          if( this.source._events ) m.events.cardContentStart[ manaEvent ].emit( this.source, { method: 'reset', path: path } );

          // Redefine mana alvo
          this.current[ path ] = defaultLimit;

          // Atualiza mana total
          this.current.total = Math.max( this.current[ path ], this.current.total );

          // Sinaliza fim da mudança de mana
          if( this.source._events ) m.events.cardContentEnd[ manaEvent ].emit( this.source, { method: 'reset', path: path, formerValue: formerValue } );
        }

        // Retorna mana atual das sendas
        return this.current;
      }
    },
    writable: true, enumerable: true
  },
  // Define valores originais das habilidades de canalização
  setBaseSkill: {
    value: function () {
      // Definição dos valores originais
      for( let path in this.paths ) this.paths[ path ].baseSkill = this.paths[ path ].skill;
    },
    enumerable: true
  },
  // Define configurações finais de canalização
  close: {
    value: function () {
      // Identificadores
      var [ paths, mana, totalMana ] = [ this.paths, this.mana, 0 ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Object.values( paths ).every( path => path.skill >= 0 && path.skill <= 5 ) );
        m.oAssert( Object.values( paths ).every( path => !path.skill || [ 'positive', 'apolar', 'negative' ].includes( path.polarity ) ) );
      }

      // Determinação do mana das sendas
      for( let path in paths ) {
        // Determina o mana da senda
        mana.base[ path ] = mana.current[ path ] = paths[ path ].skill * 4;

        // Atualiza variável do mana total
        totalMana = Math.max( totalMana, mana.base[ path ] );
      }

      // Determinação do mana total
      mana.base.total = mana.current.total = totalMana;

      // Atribuição da capacidade de conjurar, se aplicável
      if( paths.voth.skill && mana.source.content.stats.attributes.base.will >= 3 ) Object.oAssign( mana.source, m.summonable );
    },
    writable: true, enumerable: true
  }
} );
