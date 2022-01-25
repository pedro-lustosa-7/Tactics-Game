// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const callable = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Convocações
    callings: [],
    // Convoca criatura
    call: function ( creature, slotName ) {
      // Identificadores
      var [ callings, creatureRace ] = [ this.callings, creature.content.typeset.race ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( creature instanceof m.Being );
        m.oAssert( creature.isToken );
        m.oAssert( this == creature.caller );
        m.oAssert( this.activity == 'active' && creature.activity == 'unlinked' );
        m.oAssert( !callings[ creatureRace ]?.includes( creature ) );
      }

      // Ativa criatura, ou encerra função caso isso não tenha sido possível
      if( !creature.activate( slotName ) ) return false;

      // Adiciona criatura às convocadas de seu convocante
      callings.push( creature );

      // Cria arranjo de convocações para raça da criatura, se ainda não existente
      callings[ creatureRace ] ??= [];

      // Adiciona criatura ao arranjo de convocações para sua raça
      callings[ creatureRace ].push( creature );

      // Se criatura for dependente, adiciona evento para a inativar quando seu convocante for inativado
      if( creature.isBounded )
        m.events.cardActivityEnd.inactive.add( this, function () {
          if( creature.activity != 'unlinked' ) creature.inactivate( 'withdrawn' );
        }, { once: true } );

      // Adiciona evento para desconvocar criatura ao ser alheada
      m.events.cardActivityEnd.unlinked.add( creature, this.uncall, { context: this, once: true } );

      // Retorna convocações do convocante
      return callings;
    },
    // Remove criatura convocada
    uncall: function ( eventData ) {
      // Identificadores
      var creature = eventData.eventTarget,
          [ callings, creatureRace ] = [ this.callings, creature.content.typeset.race ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( creature instanceof m.Being );
        m.oAssert( creature.isToken );
        m.oAssert( callings[ creatureRace ].includes( creature ) );
      }

      // Remove criatura das convocações de seu convocante
      callings.splice( callings.indexOf( creature ), 1 );

      // Remove criatura das convocações de seu convocante para sua raça
      callings[ creatureRace ].splice( callings[ creatureRace ].indexOf( creature ), 1 );

      // Retorna convocações do convocante
      return callings;
    }
  }
};
