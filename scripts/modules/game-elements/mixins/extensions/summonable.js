// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const summonable = {};

/// Propriedades iniciais
Object.defineProperties( summonable, {
  // Conjurações
  summonings: {
    value: [], writable: true, enumerable: true
  },
  // Conjura criatura
  summon: {
    value: function ( creature, slotName ) {
      // Identificadores
      var [ summonings, creatureRace ] = [ this.summonings, creature.content.typeset.race ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.activity == 'active' );
        m.oAssert( creature.activity == 'unlinked' );
        m.oAssert( creature.isSummoned );
      }

      // Encerra função caso criatura já tenha sido conjurada
      if( creature.summoner ) return false;

      // Associa conjurador à criatura
      creature.summoner = this;

      // Adiciona criatura às conjurações de seu conjurador
      summonings.push( creature );

      // Cria arranjo de conjurações para raça da criatura, se ainda não existente
      summonings[ creatureRace ] ??= [];

      // Adiciona criatura ao arranjo de conjurações para sua raça
      summonings[ creatureRace ].push( creature );
    },
    writable: true, enumerable: true
  },
  // Remove criatura conjurada
  unsummon: {
    value: function ( creature ) {
      // Identificadores
      var [ summonings, creatureRace ] = [ this.summonings, creature.content.typeset.race ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( creature.isSummoned );
        m.oAssert( creature.activity == 'active' );
        m.oAssert( creature.summoner );
      }


    },
    writable: true, enumerable: true
  }
} );
