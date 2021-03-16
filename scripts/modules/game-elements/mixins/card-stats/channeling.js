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
      base: {}, current: {}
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
