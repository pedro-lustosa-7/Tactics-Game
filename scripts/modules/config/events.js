// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const events = {};

/// Propriedades iniciais
defineProperties: {
  // Para início de mudanças de telas
  events.screenChangeStart = {};

  // Para fim de mudanças de telas
  events.screenChangeEnd = {};

  // Para início de mudanças em molduras
  events.frameChangeStart = {};

  // Para fim de mudanças em molduras
  events.frameChangeEnd = {};

  // Para início de mudanças em pontos de destino
  events.fatePointsChangeStart = {};

  // Para fim de mudanças em pontos de destino
  events.fatePointsChangeEnd = {};

  // Para início de mudanças no conteúdo de cartas
  events.cardContentStart = {};

  // Para fim de mudanças no conteúdo de cartas
  events.cardContentEnd = {};

  // Para início de mudanças na atividade de cartas
  events.cardActivityStart = {};

  // Para fim de mudanças na atividade de cartas
  events.cardActivityEnd = {};

  // Para início de mudanças no preparo de entes
  events.beingReadinessStart = {};

  // Para fim de mudanças no preparo de entes
  events.beingReadinessEnd = {};

  // Para início de mudanças na vinculação de componentes
  events.attachabilityChangeStart = {};

  // Para fim de mudanças na vinculação de componentes
  events.attachabilityChangeEnd = {};

  // Para início de mudanças no uso de cartas
  events.cardUseStart = {};

  // Para fim de mudanças no uso de cartas
  events.cardUseEnd = {};

  // Para início de mudanças em convocações
  events.summonChangeStart = {};

  // Para fim de mudanças em convocações
  events.summonChangeEnd = {};

  // Para início de mudanças em baralhos
  events.deckChangeStart = {};

  // Para fim de mudanças em baralhos
  events.deckChangeEnd = {};

  // Para início de mudanças em ocupantes de casas do campo
  events.fieldSlotCardChangeStart = {};

  // Para fim de mudanças em ocupantes de casas do campo
  events.fieldSlotCardChangeEnd = {};

  // Para início de mudanças em fluxo
  events.flowChangeStart = {};

  // Para fim de mudanças em fluxo
  events.flowChangeEnd = {};

  // Para início de mudanças em ações
  events.actionChangeStart = {};

  // Para fim de mudanças em ações
  events.actionChangeEnd = {};

  // Para início de mudanças em condições
  events.conditionChangeStart = {};

  // Para fim de mudanças em condições
  events.conditionChangeEnd = {};

  // Métodos não configuráveis de 'events'
  Object.defineProperties( events, {
    // Adiciona evento
    addEvent: {
      value: function ( eventName, target, handler, config = {} ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( eventName, handler, config.context ) :
          target[ method ]( eventName, handler );
      }
    },
    // Remove evento
    removeEvent: {
      value: function ( eventName, target, handler, config = {} ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( eventName, handler, config.context ) :
          target.removeListener( eventName, handler );
      }
    },
    // Emite eventos
    emitEvents: {
      value: function ( target, eventData, ...eventNames ) {
        // Identificadores
        var offset = [ '-start-', '-end-' ].find( value => eventNames[0].includes( value ) );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( eventData.constructor == Object );
          m.oAssert( offset );
        }

        // Adiciona aos dados de evento aquele que engatilhou ativação da cadeia de eventos
        eventData.eventName = eventNames[0];

        // Adiciona aos dados de evento sua categoria
        eventData.eventCategory = eventData.eventName.slice( 0, eventData.eventName.search( offset ) );

        // Adiciona aos dados de evento sua fase
        eventData.eventPhase = offset.slice( 1, -1 );

        // Adiciona aos dados de evento seu tipo
        eventData.eventType = eventData.eventName.slice( eventData.eventName.search( offset ) + offset.length );

        // Adiciona aos dados de evento seu alvo
        eventData.eventTarget = target;

        // Emissão dos eventos passados
        for( let eventName of eventNames ) target.emit( eventName, eventData );
      }
    }
  } );

  // Atribuição de propriedades de 'screenChangeStart'
  screenChangeStart: {
    // Identificadores
    let screenChangeStart = events.screenChangeStart;

    // Qualquer mudança de tela
    screenChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'screen-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'screen-change-start-any', target, handler, config )
    };

    // Entrada da tela
    screenChangeStart.enter = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'screen-change-start-enter', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'screen-change-start-enter', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'screen-change-start-enter', 'screen-change-start-any' );
      }
    };

    // Saída da tela
    screenChangeStart.leave = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'screen-change-start-leave', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'screen-change-start-leave', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'screen-change-start-leave', 'screen-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'screenChangeEnd'
  screenChangeEnd: {
    // Identificadores
    let screenChangeEnd = events.screenChangeEnd;

    // Qualquer mudança de tela
    screenChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'screen-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'screen-change-end-any', target, handler, config )
    };

    // Entrada da tela
    screenChangeEnd.enter = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'screen-change-end-enter', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'screen-change-end-enter', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'screen-change-end-enter', 'screen-change-end-any' );
      }
    };

    // Saída da tela
    screenChangeEnd.leave = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'screen-change-end-leave', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'screen-change-end-leave', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'screen-change-end-leave', 'screen-change-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'frameChangeStart'
  frameChangeStart: {
    // Identificadores
    let frameChangeStart = events.frameChangeStart;

    // Qualquer mudança da moldura
    frameChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-start-any', target, handler, config )
    };

    // Mudança de contedor na moldura
    frameChangeStart.container = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-start-container', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-start-container', target, handler, config )
    };

    // Entrada de contedor na moldura
    frameChangeStart.containerIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-start-container-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-start-container-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'frame-change-start-container-in', 'frame-change-start-container', 'frame-change-start-any' );
      }
    };

    // Saída de contedor da moldura
    frameChangeStart.containerOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-start-container-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-start-container-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'frame-change-start-container-out', 'frame-change-start-container', 'frame-change-start-any' );
      }
    };

    // Mudança de componente na moldura
    frameChangeStart.component = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-start-component', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-start-component', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'frame-change-start-component', 'frame-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'frameChangeEnd'
  frameChangeEnd: {
    // Identificadores
    let frameChangeEnd = events.frameChangeEnd;

    // Qualquer mudança da moldura
    frameChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-end-any', target, handler, config )
    };

    // Mudança de contedor na moldura
    frameChangeEnd.container = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-end-container', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-end-container', target, handler, config )
    };

    // Entrada de contedor na moldura
    frameChangeEnd.containerIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-end-container-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-end-container-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'frame-change-end-container-in', 'frame-change-end-container', 'frame-change-end-any' );
      }
    };

    // Saída de contedor da moldura
    frameChangeEnd.containerOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-end-container-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-end-container-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'frame-change-end-container-out', 'frame-change-end-container', 'frame-change-end-any' );
      }
    };

    // Mudança de componente na moldura
    frameChangeEnd.component = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'frame-change-end-component', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'frame-change-end-component', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'frame-change-end-component', 'frame-change-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'fatePointsChangeStart'
  fatePointsChangeStart: {
    // Identificadores
    let fatePointsChangeStart = events.fatePointsChangeStart;

    // Qualquer mudança de pontos de destino
    fatePointsChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'fate-points-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'fate-points-change-start-any', target, handler, config )
    };

    // Aumento de pontos de destino
    fatePointsChangeStart.increase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'fate-points-change-start-increase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'fate-points-change-start-increase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'fate-points-change-start-increase', 'fate-points-change-start-any' );
      }
    };

    // Redução de pontos de destino
    fatePointsChangeStart.decrease = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'fate-points-change-start-decrease', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'fate-points-change-start-decrease', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'fate-points-change-start-decrease', 'fate-points-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'fatePointsChangeEnd'
  fatePointsChangeEnd: {
    // Identificadores
    let fatePointsChangeEnd = events.fatePointsChangeEnd;

    // Qualquer mudança de pontos de destino
    fatePointsChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'fate-points-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'fate-points-change-end-any', target, handler, config )
    };

    // Aumento de pontos de destino
    fatePointsChangeEnd.increase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'fate-points-change-end-increase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'fate-points-change-end-increase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'fate-points-change-end-increase', 'fate-points-change-end-any' );
      }
    };

    // Redução de pontos de destino
    fatePointsChangeEnd.decrease = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'fate-points-change-end-decrease', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'fate-points-change-end-decrease', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'fate-points-change-end-decrease', 'fate-points-change-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'cardContentStart'
  cardContentStart: {
    // Identificadores
    let cardContentStart = events.cardContentStart;

    // Qualquer mudança de conteúdo
    cardContentStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-any', target, handler, config )
    };

    // Mudança de atributo
    cardContentStart.attribute = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-attribute', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-attribute', target, handler, config )
    };

    // Mudança de vida
    cardContentStart.health = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-health', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-health', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-health', 'card-content-start-attribute', 'card-content-start-any' );
      }
    };

    // Mudança de iniciativa
    cardContentStart.initiative = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-initiative', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-initiative', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-initiative', 'card-content-start-attribute', 'card-content-start-any' );
      }
    };

    // Mudança de vigor
    cardContentStart.stamina = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-stamina', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-stamina', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-stamina', 'card-content-start-attribute', 'card-content-start-any' );
      }
    };

    // Mudança de agilidade
    cardContentStart.agility = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-agility', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-agility', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-agility', 'card-content-start-attribute', 'card-content-start-any' );
      }
    };

    // Mudança de vontade
    cardContentStart.will = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-will', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-will', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-will', 'card-content-start-attribute', 'card-content-start-any' );
      }
    };

    // Mudança de energia
    cardContentStart.energy = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-energy', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-energy', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-energy', 'card-content-start-attribute', 'card-content-start-any' );
      }
    };

    // Mudança de poder
    cardContentStart.power = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-power', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-power', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-power', 'card-content-start-attribute', 'card-content-start-any' );
      }
    };

    // Mudança de mana
    cardContentStart.mana = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-mana', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-mana', target, handler, config )
    };

    // Mudança de mana de Metoth
    cardContentStart.manaMetoth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-mana-metoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-mana-metoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-mana-metoth', 'card-content-start-mana', 'card-content-start-any' );
      }
    };

    // Mudança de mana de Enoth
    cardContentStart.manaEnoth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-mana-enoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-mana-enoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-mana-enoth', 'card-content-start-mana', 'card-content-start-any' );
      }
    };

    // Mudança de mana de Powth
    cardContentStart.manaPowth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-mana-powth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-mana-powth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-mana-powth', 'card-content-start-mana', 'card-content-start-any' );
      }
    };

    // Mudança de mana de Voth
    cardContentStart.manaVoth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-mana-voth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-mana-voth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-mana-voth', 'card-content-start-mana', 'card-content-start-any' );
      }
    };

    // Mudança de mana de Faoth
    cardContentStart.manaFaoth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-mana-faoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-mana-faoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-mana-faoth', 'card-content-start-mana', 'card-content-start-any' );
      }
    };

    // Mudança de potência
    cardContentStart.potency = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-potency', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-potency', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-potency', 'card-content-start-any' );
      }
    };

    // Mudança de efetividade
    cardContentStart.effectivity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-effectivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-effectivity', target, handler, config )
    };

    // Mudança de manobras
    cardContentStart.maneuver = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-maneuver', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-maneuver', target, handler, config )
    };

    // Mudança de fonte de manobras
    cardContentStart.maneuverSource = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-maneuver-source', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-maneuver-source', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-content-start-maneuver-source', 'card-content-start-maneuver', 'card-content-start-effectivity', 'card-content-start-any'
        );
      }
    };

    // Mudança de pontos de manobra
    cardContentStart.maneuverPoints = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-maneuver-points', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-maneuver-points', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-content-start-maneuver-points', 'card-content-start-maneuver', 'card-content-start-effectivity', 'card-content-start-any'
        );
      }
    };

    // Mudança de condutividade
    cardContentStart.conductivity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-conductivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-conductivity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-conductivity', 'card-content-start-effectivity', 'card-content-start-any' );
      }
    };

    // Mudança de resistência
    cardContentStart.resistance = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-resistance', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-resistance', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-resistance', 'card-content-start-effectivity', 'card-content-start-any' );
      }
    };

    // Mudança de equipamento
    cardContentStart.item = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-item', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-item', target, handler, config )
    };

    // Mudança para entrada de equipamento
    cardContentStart.itemIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-item-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-item-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-item-in', 'card-content-start-item', 'card-content-start-any' );
      }
    };

    // Mudança para saída de equipamento
    cardContentStart.itemOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-item-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-item-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-item-out', 'card-content-start-item', 'card-content-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'cardContentEnd'
  cardContentEnd: {
    // Identificadores
    let cardContentEnd = events.cardContentEnd;

    // Qualquer mudança de conteúdo
    cardContentEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-any', target, handler, config )
    };

    // Mudança de atributo
    cardContentEnd.attribute = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-attribute', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-attribute', target, handler, config )
    };

    // Mudança de vida
    cardContentEnd.health = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-health', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-health', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-health', 'card-content-end-attribute', 'card-content-end-any' );
      }
    };

    // Mudança de iniciativa
    cardContentEnd.initiative = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-initiative', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-initiative', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-initiative', 'card-content-end-attribute', 'card-content-end-any' );
      }
    };

    // Mudança de vigor
    cardContentEnd.stamina = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-stamina', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-stamina', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-stamina', 'card-content-end-attribute', 'card-content-end-any' );
      }
    };

    // Mudança de agilidade
    cardContentEnd.agility = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-agility', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-agility', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-agility', 'card-content-end-attribute', 'card-content-end-any' );
      }
    };

    // Mudança de vontade
    cardContentEnd.will = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-will', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-will', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-will', 'card-content-end-attribute', 'card-content-end-any' );
      }
    };

    // Mudança de energia
    cardContentEnd.energy = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-energy', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-energy', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-energy', 'card-content-end-attribute', 'card-content-end-any' );
      }
    };

    // Mudança de poder
    cardContentEnd.power = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-power', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-power', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-power', 'card-content-end-attribute', 'card-content-end-any' );
      }
    };

    // Mudança de mana
    cardContentEnd.mana = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-mana', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-mana', target, handler, config )
    };

    // Mudança de mana de Metoth
    cardContentEnd.manaMetoth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-mana-metoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-mana-metoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-mana-metoth', 'card-content-end-mana', 'card-content-end-any' );
      }
    };

    // Mudança de mana de Enoth
    cardContentEnd.manaEnoth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-mana-enoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-mana-enoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-mana-enoth', 'card-content-end-mana', 'card-content-end-any' );
      }
    };

    // Mudança de mana de Powth
    cardContentEnd.manaPowth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-mana-powth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-mana-powth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-mana-powth', 'card-content-end-mana', 'card-content-end-any' );
      }
    };

    // Mudança de mana de Voth
    cardContentEnd.manaVoth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-mana-voth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-mana-voth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-mana-voth', 'card-content-end-mana', 'card-content-end-any' );
      }
    };

    // Mudança de mana de Faoth
    cardContentEnd.manaFaoth = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-mana-faoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-mana-faoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-mana-faoth', 'card-content-end-mana', 'card-content-end-any' );
      }
    };

    // Mudança de potência
    cardContentEnd.potency = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-potency', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-potency', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-potency', 'card-content-end-any' );
      }
    };

    // Mudança de efetividade
    cardContentEnd.effectivity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-effectivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-effectivity', target, handler, config )
    };

    // Mudança de manobras
    cardContentEnd.maneuver = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-maneuver', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-maneuver', target, handler, config )
    };

    // Mudança de fonte de manobras
    cardContentEnd.maneuverSource = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-maneuver-source', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-maneuver-source', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-content-end-maneuver-source', 'card-content-end-maneuver', 'card-content-end-effectivity', 'card-content-end-any'
        );
      }
    };

    // Mudança de pontos de manobra
    cardContentEnd.maneuverPoints = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-maneuver-points', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-maneuver-points', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-content-end-maneuver-points', 'card-content-end-maneuver', 'card-content-end-effectivity', 'card-content-end-any'
        );
      }
    };

    // Mudança de condutividade
    cardContentEnd.conductivity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-conductivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-conductivity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-conductivity', 'card-content-end-effectivity', 'card-content-end-any' );
      }
    };

    // Mudança de resistência
    cardContentEnd.resistance = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-resistance', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-resistance', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-resistance', 'card-content-end-effectivity', 'card-content-end-any' );
      }
    };

    // Mudança de equipamento
    cardContentEnd.item = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-item', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-item', target, handler, config )
    };

    // Mudança para entrada de equipamento
    cardContentEnd.itemIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-item-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-item-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-item-in', 'card-content-end-item', 'card-content-end-any' );
      }
    };

    // Mudança para saída de equipamento
    cardContentEnd.itemOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-item-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-item-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-item-out', 'card-content-end-item', 'card-content-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'cardActivityStart'
  cardActivityStart: {
    // Identificadores
    let cardActivityStart = events.cardActivityStart;

    // Qualquer mudança de atividade
    cardActivityStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-start-any', target, handler, config )
    };

    // Mudança para estado ativo
    cardActivityStart.active = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-start-active', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-start-active', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-activity-start-active', 'card-activity-start-any' );
      }
    };

    // Mudança para estado inativo
    cardActivityStart.inactive = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-start-inactive', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-start-inactive', target, handler, config )
    };

    // Mudança para estado suspenso
    cardActivityStart.suspended = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-start-suspended', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-start-suspended', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-activity-start-suspended', 'card-activity-start-inactive', 'card-activity-start-any' );
      }
    };

    // Mudança para estado removido
    cardActivityStart.removed = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-start-removed', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-start-removed', target, handler, config )
    };

    // Mudança para estado afastado
    cardActivityStart.withdrawn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-start-withdrawn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-start-withdrawn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-activity-start-withdrawn', 'card-activity-start-removed', 'card-activity-start-inactive', 'card-activity-start-any'
        );
      }
    };

    // Mudança para estado findado
    cardActivityStart.ended = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-start-ended', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-start-ended', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-activity-start-ended', 'card-activity-start-removed', 'card-activity-start-inactive', 'card-activity-start-any'
        );
      }
    };

    // Mudança para estado alheio
    cardActivityStart.unlinked = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-start-unlinked', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-start-unlinked', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-activity-start-unlinked', 'card-activity-start-removed', 'card-activity-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'cardActivityEnd'
  cardActivityEnd: {
    // Identificadores
    let cardActivityEnd = events.cardActivityEnd;

    // Qualquer mudança de atividade
    cardActivityEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-end-any', target, handler, config )
    };

    // Mudança para estado ativo
    cardActivityEnd.active = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-end-active', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-end-active', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-activity-end-active', 'card-activity-end-any' );
      }
    };

    // Mudança para estado inativo
    cardActivityEnd.inactive = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-end-inactive', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-end-inactive', target, handler, config )
    };

    // Mudança para estado suspenso
    cardActivityEnd.suspended = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-end-suspended', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-end-suspended', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-activity-end-suspended', 'card-activity-end-inactive', 'card-activity-end-any' );
      }
    };

    // Mudança para estado removido
    cardActivityEnd.removed = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-end-removed', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-end-removed', target, handler, config )
    };

    // Mudança para estado afastado
    cardActivityEnd.withdrawn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-end-withdrawn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-end-withdrawn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-activity-end-withdrawn', 'card-activity-end-removed', 'card-activity-end-inactive', 'card-activity-end-any'
        );
      }
    };

    // Mudança para estado findado
    cardActivityEnd.ended = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-end-ended', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-end-ended', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-activity-end-ended', 'card-activity-end-removed', 'card-activity-end-inactive', 'card-activity-end-any'
        );
      }
    };

    // Mudança para estado alheio
    cardActivityEnd.unlinked = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-activity-end-unlinked', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-activity-end-unlinked', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-activity-end-unlinked', 'card-activity-end-removed', 'card-activity-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'beingReadinessStart'
  beingReadinessStart: {
    // Identificadores
    let beingReadinessStart = events.beingReadinessStart;

    // Qualquer mudança de preparo
    beingReadinessStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-start-any', target, handler, config )
    };

    // Mudança para estado preparado
    beingReadinessStart.prepared = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-start-prepared', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-start-prepared', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'being-readiness-start-prepared', 'being-readiness-start-any' );
      }
    };

    // Mudança para estado de indisponibilidade
    beingReadinessStart.unready = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-start-unready', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-start-unready', target, handler, config )
    };

    // Mudança para estado despreparado
    beingReadinessStart.unprepared = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-start-unprepared', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-start-unprepared', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'being-readiness-start-unprepared', 'being-readiness-start-unready', 'being-readiness-start-any' );
      }
    };

    // Mudança para estado ocupado
    beingReadinessStart.occupied = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-start-occupied', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-start-occupied', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'being-readiness-start-occupied', 'being-readiness-start-unready', 'being-readiness-start-any' );
      }
    };

    // Mudança para estado esgotado
    beingReadinessStart.exhausted = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-start-exhausted', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-start-exhausted', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'being-readiness-start-exhausted', 'being-readiness-start-unready', 'being-readiness-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'beingReadinessEnd'
  beingReadinessEnd: {
    // Identificadores
    let beingReadinessEnd = events.beingReadinessEnd;

    // Qualquer mudança de preparo
    beingReadinessEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-end-any', target, handler, config )
    };

    // Mudança para estado preparado
    beingReadinessEnd.prepared = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-end-prepared', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-end-prepared', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'being-readiness-end-prepared', 'being-readiness-end-any' );
      }
    };

    // Mudança para estado de indisponibilidade
    beingReadinessEnd.unready = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-end-unready', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-end-unready', target, handler, config )
    };

    // Mudança para estado despreparado
    beingReadinessEnd.unprepared = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-end-unprepared', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-end-unprepared', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'being-readiness-end-unprepared', 'being-readiness-end-unready', 'being-readiness-end-any' );
      }
    };

    // Mudança para estado ocupado
    beingReadinessEnd.occupied = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-end-occupied', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-end-occupied', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'being-readiness-end-occupied', 'being-readiness-end-unready', 'being-readiness-end-any' );
      }
    };

    // Mudança para estado esgotado
    beingReadinessEnd.exhausted = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'being-readiness-end-exhausted', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'being-readiness-end-exhausted', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'being-readiness-end-exhausted', 'being-readiness-end-unready', 'being-readiness-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'attachabilityChangeStart'
  attachabilityChangeStart: {
    // Identificadores
    let attachabilityChangeStart = events.attachabilityChangeStart;

    // Qualquer mudança de vinculação
    attachabilityChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-start-any', target, handler, config )
    };

    // Mudança de vinculante
    attachabilityChangeStart.attacher = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-start-attacher', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-start-attacher', target, handler, config )
    };

    // Mudança para entrada em vinculante
    attachabilityChangeStart.attacherIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-start-attacher-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-start-attacher-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'attachability-change-start-attacher-in', 'attachability-change-start-attacher', 'attachability-change-start-any'
        );
      }
    };

    // Mudança para saída de vinculante
    attachabilityChangeStart.attacherOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-start-attacher-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-start-attacher-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'attachability-change-start-attacher-out', 'attachability-change-start-attacher', 'attachability-change-start-any'
        );
      }
    };

    // Mudança de vinculado
    attachabilityChangeStart.attachment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-start-attachment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-start-attachment', target, handler, config )
    };

    // Mudança para entrada de vinculado
    attachabilityChangeStart.attachmentIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-start-attachment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-start-attachment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'attachability-change-start-attachment-in', 'attachability-change-start-attachment', 'attachability-change-start-any'
        );
      }
    };

    // Mudança para saída de vinculado
    attachabilityChangeStart.attachmentOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-start-attachment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-start-attachment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'attachability-change-start-attachment-out', 'attachability-change-start-attachment', 'attachability-change-start-any'
        );
      }
    };
  }

  // Atribuição de propriedades de 'attachabilityChangeEnd'
  attachabilityChangeEnd: {
    // Identificadores
    let attachabilityChangeEnd = events.attachabilityChangeEnd;

    // Qualquer mudança de vinculação
    attachabilityChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-end-any', target, handler, config )
    };

    // Mudança de vinculante
    attachabilityChangeEnd.attacher = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-end-attacher', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-end-attacher', target, handler, config )
    };

    // Mudança para entrada em vinculante
    attachabilityChangeEnd.attacherIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-end-attacher-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-end-attacher-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'attachability-change-end-attacher-in', 'attachability-change-end-attacher', 'attachability-change-end-any'
        );
      }
    };

    // Mudança para saída de vinculante
    attachabilityChangeEnd.attacherOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-end-attacher-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-end-attacher-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'attachability-change-end-attacher-out', 'attachability-change-end-attacher', 'attachability-change-end-any'
        );
      }
    };

    // Mudança de vinculado
    attachabilityChangeEnd.attachment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-end-attachment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-end-attachment', target, handler, config )
    };

    // Mudança para entrada de vinculado
    attachabilityChangeEnd.attachmentIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-end-attachment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-end-attachment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'attachability-change-end-attachment-in', 'attachability-change-end-attachment', 'attachability-change-end-any'
        );
      }
    };

    // Mudança para saída de vinculado
    attachabilityChangeEnd.attachmentOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'attachability-change-end-attachment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'attachability-change-end-attachment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'attachability-change-end-attachment-out', 'attachability-change-end-attachment', 'attachability-change-end-any'
        );
      }
    };
  }

  // Atribuição de propriedades de 'cardUseStart'
  cardUseStart: {
    // Identificadores
    let cardUseStart = events.cardUseStart;

    // Qualquer mudança de uso
    cardUseStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-start-any', target, handler, config )
    };

    // Mudança para estado usado ou desusado
    cardUseStart.useInOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-start-use-in-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-start-use-in-out', target, handler, config )
    };

    // Mudança para estado usado
    cardUseStart.useIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-start-use-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-start-use-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-use-start-use-in', 'card-use-start-use-in-out', 'card-use-start-any' );
      }
    };

    // Mudança para estado desusado
    cardUseStart.useOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-start-use-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-start-use-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-use-start-use-out', 'card-use-start-use-in-out', 'card-use-start-any' );
      }
    };

    // Para magias, aplicação de sustentação do uso
    cardUseStart.sustain = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-start-sustain', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-start-sustain', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-use-start-sustain', 'card-use-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'cardUseEnd'
  cardUseEnd: {
    // Identificadores
    let cardUseEnd = events.cardUseEnd;

    // Qualquer mudança de uso
    cardUseEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-end-any', target, handler, config )
    };

    // Mudança para estado usado ou desusado
    cardUseEnd.useInOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-end-use-in-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-end-use-in-out', target, handler, config )
    };

    // Mudança para estado usado
    cardUseEnd.useIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-end-use-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-end-use-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-use-end-use-in', 'card-use-end-use-in-out', 'card-use-end-any' );
      }
    };

    // Mudança para estado desusado
    cardUseEnd.useOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-end-use-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-end-use-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-use-end-use-out', 'card-use-end-use-in-out', 'card-use-end-any' );
      }
    };

    // Para magias, aplicação de sustentação do uso
    cardUseEnd.sustain = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-end-sustain', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-end-sustain', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-use-end-sustain', 'card-use-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'summonChangeStart'
  summonChangeStart: {
    // Identificadores
    let summonChangeStart = events.summonChangeStart;

    // Qualquer mudança de convocação
    summonChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'summon-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'summon-change-start-any', target, handler, config )
    };

    // Mudança para entrada de uma convocação
    summonChangeStart.summonIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'summon-change-start-summon-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'summon-change-start-summon-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'summon-change-start-summon-in', 'summon-change-start-any' );
      }
    };

    // Mudança para saída de uma convocação
    summonChangeStart.summonOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'summon-change-start-summon-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'summon-change-start-summon-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'summon-change-start-summon-out', 'summon-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'summonChangeEnd'
  summonChangeEnd: {
    // Identificadores
    let summonChangeEnd = events.summonChangeEnd;

    // Qualquer mudança de convocação
    summonChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'summon-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'summon-change-end-any', target, handler, config )
    };

    // Mudança para entrada de uma convocação
    summonChangeEnd.summonIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'summon-change-end-summon-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'summon-change-end-summon-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'summon-change-end-summon-in', 'summon-change-end-any' );
      }
    };

    // Mudança para saída de uma convocação
    summonChangeEnd.summonOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'summon-change-end-summon-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'summon-change-end-summon-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'summon-change-end-summon-out', 'summon-change-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'deckChangeStart'
  deckChangeStart: {
    // Identificadores
    let deckChangeStart = events.deckChangeStart;

    // Qualquer mudança de baralho
    deckChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'deck-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'deck-change-start-any', target, handler, config )
    };

    // Adição de cartas ao baralho
    deckChangeStart.add = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'deck-change-start-add', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'deck-change-start-add', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'deck-change-start-add', 'deck-change-start-any' );
      }
    };

    // Remoção de cartas do baralho
    deckChangeStart.remove = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'deck-change-start-remove', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'deck-change-start-remove', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'deck-change-start-remove', 'deck-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'deckChangeEnd'
  deckChangeEnd: {
    // Identificadores
    let deckChangeEnd = events.deckChangeEnd;

    // Qualquer mudança de baralho
    deckChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'deck-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'deck-change-end-any', target, handler, config )
    };

    // Adição de cartas ao baralho
    deckChangeEnd.add = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'deck-change-end-add', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'deck-change-end-add', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'deck-change-end-add', 'deck-change-end-any' );
      }
    };

    // Remoção de cartas do baralho
    deckChangeEnd.remove = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'deck-change-end-remove', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'deck-change-end-remove', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'deck-change-end-remove', 'deck-change-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'fieldSlotCardChangeStart'
  fieldSlotCardChangeStart: {
    // Identificadores
    let fieldSlotCardChangeStart = events.fieldSlotCardChangeStart;

    // Qualquer mudança de ocupante
    fieldSlotCardChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'field-slot-card-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'field-slot-card-change-start-any', target, handler, config )
    };

    // Entrada de ocupante
    fieldSlotCardChangeStart.enter = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'field-slot-card-change-start-enter', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'field-slot-card-change-start-enter', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'field-slot-card-change-start-enter', 'field-slot-card-change-start-any' );
      }
    };

    // Saída de ocupante
    fieldSlotCardChangeStart.leave = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'field-slot-card-change-start-leave', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'field-slot-card-change-start-leave', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'field-slot-card-change-start-leave', 'field-slot-card-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'fieldSlotCardChangeEnd'
  fieldSlotCardChangeEnd: {
    // Identificadores
    let fieldSlotCardChangeEnd = events.fieldSlotCardChangeEnd;

    // Qualquer mudança de ocupante
    fieldSlotCardChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'field-slot-card-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'field-slot-card-change-end-any', target, handler, config )
    };

    // Entrada de ocupante
    fieldSlotCardChangeEnd.enter = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'field-slot-card-change-end-enter', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'field-slot-card-change-end-enter', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'field-slot-card-change-end-enter', 'field-slot-card-change-end-any' );
      }
    };

    // Saída de ocupante
    fieldSlotCardChangeEnd.leave = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'field-slot-card-change-end-leave', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'field-slot-card-change-end-leave', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'field-slot-card-change-end-leave', 'field-slot-card-change-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'flowChangeStart'
  flowChangeStart: {
    // Identificadores
    let flowChangeStart = events.flowChangeStart;

    // Qualquer mudança de fluxo
    flowChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-any', target, handler, config )
    };

    // Para rodadas
    flowChangeStart.round = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-round', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-round', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-round', 'flow-change-start-any' );
      }
    };

    // Para fases
    flowChangeStart.phase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-phase', target, handler, config )
    };

    // Para fases do preparo
    flowChangeStart.setupPhase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-setup-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-setup-phase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-setup-phase', 'flow-change-start-phase', 'flow-change-start-any' );
      }
    };

    // Para fases da batalha
    flowChangeStart.battlePhase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-battle-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-battle-phase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-battle-phase', 'flow-change-start-phase', 'flow-change-start-any' );
      }
    };

    // Para etapas
    flowChangeStart.step = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-step', target, handler, config )
    };

    // Para etapas do arranjo
    flowChangeStart.arrangementStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-arrangement-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-arrangement-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-arrangement-step', 'flow-change-start-step', 'flow-change-start-any' );
      }
    };

    // Para etapas da mobilização
    flowChangeStart.deploymentStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-deployment-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-deployment-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-deployment-step', 'flow-change-start-step', 'flow-change-start-any' );
      }
    };

    // Para etapas da alocação
    flowChangeStart.allocationStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-allocation-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-allocation-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-allocation-step', 'flow-change-start-step', 'flow-change-start-any' );
      }
    };

    // Para etapas da batalha
    flowChangeStart.battleStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-battle-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-battle-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-battle-step', 'flow-change-start-step', 'flow-change-start-any' );
      }
    };

    // Para turnos
    flowChangeStart.turn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-turn', target, handler, config )
    };

    // Para turnos do preparo
    flowChangeStart.setupTurn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-setup-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-setup-turn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-setup-turn', 'flow-change-start-turn', 'flow-change-start-any' );
      }
    };

    // Para turnos da batalha
    flowChangeStart.battleTurn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-battle-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-battle-turn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-battle-turn', 'flow-change-start-turn',  'flow-change-start-any' );
      }
    };

    // Para períodos
    flowChangeStart.period = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-period', target, handler, config )
    };

    // Para períodos intersticiais
    flowChangeStart.breakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-break-period', target, handler, config )
    };

    // Para períodos de pré-combates
    flowChangeStart.preCombatBreakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-pre-combat-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-pre-combat-break-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-change-start-pre-combat-break-period', 'flow-change-start-break-period', 'flow-change-start-period', 'flow-change-start-any'
        );
      }
    };

    // Para períodos de pós-combates
    flowChangeStart.postCombatBreakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-post-combat-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-post-combat-break-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-change-start-post-combat-break-period', 'flow-change-start-break-period', 'flow-change-start-period', 'flow-change-start-any'
        );
      }
    };

    // Para períodos de combates
    flowChangeStart.combatPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-combat-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-combat-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-combat-period', 'flow-change-start-period', 'flow-change-start-any' );
      }
    };

    // Para períodos de remobilizações
    flowChangeStart.redeploymentPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-redeployment-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-redeployment-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-redeployment-period', 'flow-change-start-period', 'flow-change-start-any' );
      }
    };

    // Para blocos
    flowChangeStart.block = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-block', target, handler, config )
    };

    // Para blocos de períodos intersticiais
    flowChangeStart.breakBlock = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-break-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-break-block', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-break-block', 'flow-change-start-block', 'flow-change-start-any' );
      }
    };

    // Para blocos de combates
    flowChangeStart.combatBlock = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-combat-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-combat-block', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-combat-block', 'flow-change-start-block', 'flow-change-start-any' );
      }
    };

    // Para segmentos
    flowChangeStart.segment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-segment', target, handler, config )
    };

    // Para segmentos de períodos intersticiais
    flowChangeStart.breakSegment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-break-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-break-segment', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-break-segment', 'flow-change-start-segment', 'flow-change-start-any' );
      }
    };

    // Para segmentos de combates
    flowChangeStart.combatSegment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-combat-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-combat-segment', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-combat-segment', 'flow-change-start-segment', 'flow-change-start-any' );
      }
    };

    // Para paridades
    flowChangeStart.parity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-parity', target, handler, config )
    };

    // Para paridades ímpares
    flowChangeStart.oddParity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-odd-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-odd-parity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-odd-parity', 'flow-change-start-parity', 'flow-change-start-any' );
      }
    };

    // Para paridades pares
    flowChangeStart.evenParity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-even-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-even-parity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-even-parity', 'flow-change-start-parity', 'flow-change-start-any' );
      }
    };

    // Para jogadas
    flowChangeStart.move = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-start-move', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-start-move', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-start-move', 'flow-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'flowChangeEnd'
  flowChangeEnd: {
    // Identificadores
    let flowChangeEnd = events.flowChangeEnd;

    // Qualquer mudança de fluxo
    flowChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-any', target, handler, config )
    };

    // Para rodadas
    flowChangeEnd.round = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-round', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-round', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-round', 'flow-change-end-any' );
      }
    };

    // Para fases
    flowChangeEnd.phase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-phase', target, handler, config )
    };

    // Para fases do preparo
    flowChangeEnd.setupPhase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-setup-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-setup-phase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-setup-phase', 'flow-change-end-phase', 'flow-change-end-any' );
      }
    };

    // Para fases da batalha
    flowChangeEnd.battlePhase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-battle-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-battle-phase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-battle-phase', 'flow-change-end-phase', 'flow-change-end-any' );
      }
    };

    // Para etapas
    flowChangeEnd.step = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-step', target, handler, config )
    };

    // Para etapas do arranjo
    flowChangeEnd.arrangementStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-arrangement-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-arrangement-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-arrangement-step', 'flow-change-end-step', 'flow-change-end-any' );
      }
    };

    // Para etapas da mobilização
    flowChangeEnd.deploymentStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-deployment-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-deployment-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-deployment-step', 'flow-change-end-step', 'flow-change-end-any' );
      }
    };

    // Para etapas da alocação
    flowChangeEnd.allocationStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-allocation-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-allocation-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-allocation-step', 'flow-change-end-step', 'flow-change-end-any' );
      }
    };

    // Para etapas da batalha
    flowChangeEnd.battleStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-battle-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-battle-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-battle-step', 'flow-change-end-step', 'flow-change-end-any' );
      }
    };

    // Para turnos
    flowChangeEnd.turn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-turn', target, handler, config )
    };

    // Para turnos do preparo
    flowChangeEnd.setupTurn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-setup-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-setup-turn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-setup-turn', 'flow-change-end-turn', 'flow-change-end-any' );
      }
    };

    // Para turnos da batalha
    flowChangeEnd.battleTurn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-battle-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-battle-turn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-battle-turn', 'flow-change-end-turn',  'flow-change-end-any' );
      }
    };

    // Para períodos
    flowChangeEnd.period = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-period', target, handler, config )
    };

    // Para períodos intersticiais
    flowChangeEnd.breakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-break-period', target, handler, config )
    };

    // Para períodos de pré-combates
    flowChangeEnd.preCombatBreakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-pre-combat-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-pre-combat-break-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-change-end-pre-combat-break-period', 'flow-change-end-break-period', 'flow-change-end-period', 'flow-change-end-any'
        );
      }
    };

    // Para períodos de pós-combates
    flowChangeEnd.postCombatBreakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-post-combat-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-post-combat-break-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-change-end-post-combat-break-period', 'flow-change-end-break-period', 'flow-change-end-period', 'flow-change-end-any'
        );
      }
    };

    // Para períodos de combates
    flowChangeEnd.combatPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-combat-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-combat-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-combat-period', 'flow-change-end-period', 'flow-change-end-any' );
      }
    };

    // Para períodos de remobilizações
    flowChangeEnd.redeploymentPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-redeployment-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-redeployment-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-redeployment-period', 'flow-change-end-period', 'flow-change-end-any' );
      }
    };

    // Para blocos
    flowChangeEnd.block = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-block', target, handler, config )
    };

    // Para blocos de períodos intersticiais
    flowChangeEnd.breakBlock = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-break-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-break-block', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-break-block', 'flow-change-end-block', 'flow-change-end-any' );
      }
    };

    // Para blocos de combates
    flowChangeEnd.combatBlock = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-combat-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-combat-block', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-combat-block', 'flow-change-end-block', 'flow-change-end-any' );
      }
    };

    // Para segmentos
    flowChangeEnd.segment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-segment', target, handler, config )
    };

    // Para segmentos de períodos intersticiais
    flowChangeEnd.breakSegment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-break-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-break-segment', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-break-segment', 'flow-change-end-segment', 'flow-change-end-any' );
      }
    };

    // Para segmentos de combates
    flowChangeEnd.combatSegment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-combat-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-combat-segment', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-combat-segment', 'flow-change-end-segment', 'flow-change-end-any' );
      }
    };

    // Para paridades
    flowChangeEnd.parity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-parity', target, handler, config )
    };

    // Para paridades ímpares
    flowChangeEnd.oddParity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-odd-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-odd-parity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-odd-parity', 'flow-change-end-parity', 'flow-change-end-any' );
      }
    };

    // Para paridades pares
    flowChangeEnd.evenParity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-even-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-even-parity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-even-parity', 'flow-change-end-parity', 'flow-change-end-any' );
      }
    };

    // Para jogadas
    flowChangeEnd.move = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-change-end-move', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-change-end-move', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-change-end-move', 'flow-change-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'actionChangeStart'
  actionChangeStart: {
    // Identificadores
    let actionChangeStart = events.actionChangeStart;

    // Qualquer mudança de ação
    actionChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-start-any', target, handler, config )
    };

    // Acionamento da ação
    actionChangeStart.commit = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-start-commit', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-start-commit', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'action-change-start-commit', 'action-change-start-any' );
      }
    };

    // Término da ação
    actionChangeStart.complete = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-start-complete', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-start-complete', target, handler, config )
    };

    // Conclusão da ação
    actionChangeStart.finish = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-start-finish', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-start-finish', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'action-change-start-finish', 'action-change-start-complete', 'action-change-start-any' );
      }
    };

    // Interrompimento da ação
    actionChangeStart.interrupt = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-start-interrupt', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-start-interrupt', target, handler, config )
    };

    // Abortamento da ação
    actionChangeStart.abort = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-start-abort', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-start-abort', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'action-change-start-abort', 'action-change-start-interrupt', 'action-change-start-complete', 'action-change-start-any'
        );
      }
    };

    // Impedimento da ação
    actionChangeStart.prevent = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-start-prevent', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-start-prevent', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'action-change-start-prevent', 'action-change-start-interrupt', 'action-change-start-complete', 'action-change-start-any'
        );
      }
    };

    // Cancelamento da ação
    actionChangeStart.cancel = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-start-cancel', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-start-cancel', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'action-change-start-cancel', 'action-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'actionChangeEnd'
  actionChangeEnd: {
    // Identificadores
    let actionChangeEnd = events.actionChangeEnd;

    // Qualquer mudança de ação
    actionChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-end-any', target, handler, config )
    };

    // Acionamento da ação
    actionChangeEnd.commit = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-end-commit', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-end-commit', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'action-change-end-commit', 'action-change-end-any' );
      }
    };

    // Término da ação
    actionChangeEnd.complete = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-end-complete', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-end-complete', target, handler, config )
    };

    // Conclusão da ação
    actionChangeEnd.finish = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-end-finish', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-end-finish', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'action-change-end-finish', 'action-change-end-complete', 'action-change-end-any' );
      }
    };

    // Interrompimento da ação
    actionChangeEnd.interrupt = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-end-interrupt', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-end-interrupt', target, handler, config )
    };

    // Abortamento da ação
    actionChangeEnd.abort = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-end-abort', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-end-abort', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'action-change-end-abort', 'action-change-end-interrupt', 'action-change-end-complete', 'action-change-end-any'
        );
      }
    };

    // Impedimento da ação
    actionChangeEnd.prevent = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-end-prevent', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-end-prevent', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'action-change-end-prevent', 'action-change-end-interrupt', 'action-change-end-complete', 'action-change-end-any'
        );
      }
    };

    // Cancelamento da ação
    actionChangeEnd.cancel = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'action-change-end-cancel', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'action-change-end-cancel', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'action-change-end-cancel', 'action-change-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'conditionChangeStart'
  conditionChangeStart: {
    // Identificadores
    let conditionChangeStart = events.conditionChangeStart;

    // Qualquer mudança de condição
    conditionChangeStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'condition-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'condition-change-start-any', target, handler, config )
    };

    // Aplicação de condição
    conditionChangeStart.apply = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'condition-change-start-apply', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'condition-change-start-apply', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'condition-change-start-apply', 'condition-change-start-any' );
      }
    };

    // Remoção de condição
    conditionChangeStart.drop = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'condition-change-start-drop', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'condition-change-start-drop', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'condition-change-start-drop', 'condition-change-start-any' );
      }
    };
  }

  // Atribuição de propriedades de 'conditionChangeEnd'
  conditionChangeEnd: {
    // Identificadores
    let conditionChangeEnd = events.conditionChangeEnd;

    // Qualquer mudança de condição
    conditionChangeEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'condition-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'condition-change-end-any', target, handler, config )
    };

    // Aplicação de condição
    conditionChangeEnd.apply = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'condition-change-end-apply', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'condition-change-end-apply', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'condition-change-end-apply', 'condition-change-end-any' );
      }
    };

    // Remoção de condição
    conditionChangeEnd.drop = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'condition-change-end-drop', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'condition-change-end-drop', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'condition-change-end-drop', 'condition-change-end-any' );
      }
    };
  }
}
