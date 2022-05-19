// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const sumonable = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Convocações
    summons: [],
    // Convoca criatura
    summon: function ( creature, slotName ) {
      // Identificadores
      var [ summons, creatureRace ] = [ this.summons, creature.content.typeset.race ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( creature instanceof m.Being );
        m.oAssert( creature.isToken );
        m.oAssert( this == creature.summoner );
        m.oAssert( this.activity == 'active' && creature.activity == 'unlinked' );
        m.oAssert( !summons[ creatureRace ]?.includes( creature ) );
      }

      // Ativa criatura, ou encerra função caso isso não tenha sido possível
      if( !creature.activate( slotName ) ) return false;

      // Adiciona criatura às convocadas de seu convocante
      summons.push( creature );

      // Cria arranjo de convocações para raça da criatura, se ainda não existente
      summons[ creatureRace ] ??= [];

      // Adiciona criatura ao arranjo de convocações para sua raça
      summons[ creatureRace ].push( creature );

      // Se criatura for um pertence, adiciona evento para a inativar quando seu convocante for inativado
      if( creature.isOwned )
        m.events.cardActivityEnd.inactive.add( this, function () {
          if( creature.activity != 'unlinked' ) creature.inactivate( 'withdrawn' );
        }, { once: true } );

      // Adiciona evento para desconvocar criatura ao ser alheada
      m.events.cardActivityEnd.unlinked.add( creature, this.unsummon, { context: this, once: true } );

      // Retorna convocações do convocante
      return summons;
    },
    // Remove criatura convocada
    unsummon: function ( eventData = {} ) {
      // Identificadores
      var creature = eventData.eventTarget,
          [ summons, creatureRace ] = [ this.summons, creature.content.typeset.race ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( creature instanceof m.Being );
        m.oAssert( creature.isToken );
        m.oAssert( summons[ creatureRace ].includes( creature ) );
      }

      // Remove criatura das convocações de seu convocante
      summons.splice( summons.indexOf( creature ), 1 );

      // Remove criatura das convocações de seu convocante para sua raça
      summons[ creatureRace ].splice( summons[ creatureRace ].indexOf( creature ), 1 );

      // Retorna convocações do convocante
      return summons;
    }
  }
};
