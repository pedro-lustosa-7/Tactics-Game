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
        m.oAssert( creature.isSummoned );
        m.oAssert( this == creature.caller );
        m.oAssert( this.activity == 'active' && creature.activity == 'unlinked' );
        m.oAssert( !summonings[ creatureRace ]?.includes( creature ) );
      }

      // Ativa criatura
      creature.activate( slotName );

      // Adiciona criatura às conjurações de seu conjurador
      summonings.push( creature );

      // Cria arranjo de conjurações para raça da criatura, se ainda não existente
      summonings[ creatureRace ] ??= [];

      // Adiciona criatura ao arranjo de conjurações para sua raça
      summonings[ creatureRace ].push( creature );

      // Adiciona evento para desconjurar criatura ao ser inativada
      m.events.cardChange.inactive.add( creature, this.unsummon );

      // Retorna conjurações do conjurador
      return summonings;
    },
    writable: true, enumerable: true
  },
  // Remove criatura conjurada
  unsummon: {
    value: function ( eventData ) {
      // Identificadores
      var creature = this,
          [ caller, summonings, creatureRace ] = [ creature.caller, creature.caller.summonings, creature.content.typeset.race ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( creature.isSummoned );
        m.oAssert( summonings[ creatureRace ].includes( creature ) );
      }

      // Remove criatura das conjurações de seu conjurador
      summonings.splice( summonings.indexOf( creature ), 1 );

      // Remove criatura das conjurações de seu conjurador para sua raça
      summonings[ creatureRace ].splice( summonings[ creatureRace ].indexOf( creature ), 1 );

      // Remove evento para desconjurar criatura ao ser inativada
      m.events.cardChange.inactive.remove( creature, this.unsummon );

      // Retorna conjurações do conjurador
      return summonings;
    },
    writable: true, enumerable: true
  }
} );
