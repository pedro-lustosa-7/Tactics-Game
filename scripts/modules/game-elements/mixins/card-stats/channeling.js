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
        name: 'metoth', skill: 0, baseSkill: 0, polarity: 'apolar'
      },
      enoth: {
        name: 'enoth', skill: 0, baseSkill: 0, polarity: ''
      },
      powth: {
        name: 'powth', skill: 0, baseSkill: 0, polarity: 'apolar'
      },
      voth: {
        name: 'voth', skill: 0, baseSkill: 0, polarity: ''
      },
      faoth: {
        name: 'faoth', skill: 0, baseSkill: 0, polarity: ''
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
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( path in this.current );
          m.oAssert( amount >= 0 );
          m.oAssert( Number.isInteger( amount ) );
        }

        // Retorna valor original do mana caso valor atual seja igual a ele ou maior
        if( this.current[ path ] >= this.base[ path ] ) return this.base[ path ];

        // Restaura valor do mana
        this.current[ path ] = Math.min( this.current[ path ] + amount, this.base[ path ] );

        // Sinaliza mudança de mana
        if( this.source._events ) m.events.cardChange.mana.emit( this.source );

        // Retorna mana alvo
        return this.current[ path ];
      },
      // Diminui valor atual de mana de uma senda segundo íntegro passado, até o valor mínimo de 0
      reduce: function ( amount, path ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( path in this.current );
          m.oAssert( amount >= 0 );
          m.oAssert( Number.isInteger( amount ) );
        }

        // Reduz valor do mana
        this.current[ path ] = Math.max( this.current[ path ] - amount, 0 );

        // Sinaliza mudança de mana
        if( this.source._events ) m.events.cardChange.mana.emit( this.source );

        // Retorna mana alvo
        return this.current[ path ];
      },
      // Redefine valor atual de mana das sendas alvos para seu valor original
      reset: function ( ...paths ) {
        // Por padrão, aplica a função a todo o mana das sendas
        if( !paths.length ) paths = Object.keys( this.current );

        // Redefinição do mana das sendas alvos
        for( let path of paths ) {
          if( m.gameWindow.developmentEnv ) m.oAssert( path in this.current );
          this.current[ path ] = this.base[ path ];
        }

        // Sinaliza mudança de mana
        if( this.source._events ) m.events.cardChange.mana.emit( this.source );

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
      if( m.gameWindow.developmentEnv )
        m.oAssert( Object.values( paths ).every( path => !path.skill || [ 'positive', 'apolar', 'negative' ].includes( path.polarity ) ) );

      // Determinação do mana das sendas
      for( let path in paths ) {
        // Determina o mana da senda
        mana.base[ path ] = mana.current[ path ] = paths[ path ].skill * 4;

        // Atualiza variável do mana total
        totalMana = Math.max( totalMana, mana.base[ path ] );
      }

      // Determinação do mana total
      mana.base.total = mana.current.total = totalMana;
    },
    writable: true, enumerable: true
  }
} );
