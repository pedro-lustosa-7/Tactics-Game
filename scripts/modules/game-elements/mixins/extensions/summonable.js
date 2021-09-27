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

      // Ativa criatura, ou encerra função caso isso não tenha sido possível
      if( !creature.activate( slotName ) ) return false;

      // Adiciona criatura às conjurações de seu conjurador
      summonings.push( creature );

      // Cria arranjo de conjurações para raça da criatura, se ainda não existente
      summonings[ creatureRace ] ??= [];

      // Adiciona criatura ao arranjo de conjurações para sua raça
      summonings[ creatureRace ].push( creature );

      // Se criatura for dependente, adiciona evento para a inativar quando seu convocante for inativado
      if( creature.isBounded )
        m.events.cardActivityEnd.inactive.add( this, function () {
          if( creature.activity != 'unlinked' ) creature.inactivate( 'withdrawn' );
        }, { once: true } );

      // Adiciona evento para desconjurar criatura ao ser alheada
      m.events.cardActivityEnd.unlinked.add( creature, this.unsummon, { context: this, once: true } );

      // Retorna conjurações do conjurador
      return summonings;
    },
    writable: true, enumerable: true
  },
  // Remove criatura conjurada
  unsummon: {
    value: function ( eventData ) {
      // Identificadores
      var creature = eventData.eventTarget,
          [ summonings, creatureRace ] = [ this.summonings, creature.content.typeset.race ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( creature.isSummoned );
        m.oAssert( summonings[ creatureRace ].includes( creature ) );
      }

      // Remove criatura das conjurações de seu conjurador
      summonings.splice( summonings.indexOf( creature ), 1 );

      // Remove criatura das conjurações de seu conjurador para sua raça
      summonings[ creatureRace ].splice( summonings[ creatureRace ].indexOf( creature ), 1 );

      // Retorna conjurações do conjurador
      return summonings;
    },
    writable: true, enumerable: true
  }
} );
