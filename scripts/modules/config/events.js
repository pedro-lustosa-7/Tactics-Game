// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const events = {};

/// Propriedades iniciais
defineProperties: {
  // Para interações entre cadeia de ouvintes de dado evento e seu emissor
  events.current = {
    // Indica se evento está impedido de prosseguir
    isPrevented: false,
    // Indica se evento prosseguirá, mas com ajustes
    isAdjusted: false
  }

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

  // Para início de mudanças no vinculamento de cartas
  events.cardAttachabilityStart = {};

  // Para fim de mudanças no vinculamento de cartas
  events.cardAttachabilityEnd = {};

  // Para início de mudanças no uso de cartas
  events.cardUseStart = {};

  // Para fim de mudanças no uso de cartas
  events.cardUseEnd = {};

  // Para início de mudanças em baralhos
  events.deckChangeStart = {};

  // Para fim de mudanças em baralhos
  events.deckChangeEnd = {};

  // Para início de progressões em fluxo
  events.flowProgressStart = {};

  // Para fim de progressões em fluxo
  events.flowProgressEnd = {};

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

        // Redefine evento atual
        events.current = {
          isPrevented: false, isAdjusted: false
        };

        // Adiciona aos dados de evento aquele que engatilhou ativação da cadeia de eventos
        eventData.eventName = eventNames[0];

        // Adiciona aos dados de evento sua categoria
        eventData.eventCategory = eventData.eventName.slice( 0, eventData.eventName.search( offset ) );

        // Adiciona aos dados de evento sua fase
        eventData.eventPhase = offset.slice( 1, offset.length - 1 );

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

    // Mudança de efetividade
    cardContentStart.effectivity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-effectivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-effectivity', target, handler, config )
    };

    // Mudança de manobra
    cardContentStart.maneuver = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-maneuver', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-maneuver', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-maneuver', 'card-content-start-effectivity', 'card-content-start-any' );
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
    cardContentStart.equipment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-equipment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-equipment', target, handler, config )
    };

    // Mudança para entrada de equipamento
    cardContentStart.equipmentIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-equipment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-equipment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-equipment-in', 'card-content-start-equipment', 'card-content-start-any' );
      }
    };

    // Mudança para saída de equipamento
    cardContentStart.equipmentOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-start-equipment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-start-equipment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-start-equipment-out', 'card-content-start-equipment', 'card-content-start-any' );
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

    // Mudança de efetividade
    cardContentEnd.effectivity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-effectivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-effectivity', target, handler, config )
    };

    // Mudança de manobra
    cardContentEnd.maneuver = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-maneuver', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-maneuver', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-maneuver', 'card-content-end-effectivity', 'card-content-end-any' );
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
    cardContentEnd.equipment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-equipment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-equipment', target, handler, config )
    };

    // Mudança para entrada de equipamento
    cardContentEnd.equipmentIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-equipment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-equipment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-equipment-in', 'card-content-end-equipment', 'card-content-end-any' );
      }
    };

    // Mudança para saída de equipamento
    cardContentEnd.equipmentOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-content-end-equipment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-content-end-equipment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-content-end-equipment-out', 'card-content-end-equipment', 'card-content-end-any' );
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
        return events.emitEvents( target, eventData, 'card-activity-start-unlinked', 'card-activity-start-any' );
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
        return events.emitEvents( target, eventData, 'card-activity-end-unlinked', 'card-activity-end-any' );
      }
    };
  }

  // Atribuição de propriedades de 'cardAttachabilityStart'
  cardAttachabilityStart: {
    // Identificadores
    let cardAttachabilityStart = events.cardAttachabilityStart;

    // Qualquer mudança de vinculamento
    cardAttachabilityStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-start-any', target, handler, config )
    };

    // Mudança de vinculante
    cardAttachabilityStart.attacher = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-start-attacher', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-start-attacher', target, handler, config )
    };

    // Mudança para entrada em vinculante
    cardAttachabilityStart.attacherIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-start-attacher-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-start-attacher-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-attachability-start-attacher-in', 'card-attachability-start-attacher', 'card-attachability-start-any' );
      }
    };

    // Mudança para saída de vinculante
    cardAttachabilityStart.attacherOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-start-attacher-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-start-attacher-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-attachability-start-attacher-out', 'card-attachability-start-attacher', 'card-attachability-start-any' );
      }
    };

    // Mudança de vinculado
    cardAttachabilityStart.attachment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-start-attachment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-start-attachment', target, handler, config )
    };

    // Mudança para entrada de vinculado
    cardAttachabilityStart.attachmentIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-start-attachment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-start-attachment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-attachability-start-attachment-in', 'card-attachability-start-attachment', 'card-attachability-start-any'
        );
      }
    };

    // Mudança para saída de vinculado
    cardAttachabilityStart.attachmentOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-start-attachment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-start-attachment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-attachability-start-attachment-out', 'card-attachability-start-attachment', 'card-attachability-start-any'
        );
      }
    };
  }

  // Atribuição de propriedades de 'cardAttachabilityEnd'
  cardAttachabilityEnd: {
    // Identificadores
    let cardAttachabilityEnd = events.cardAttachabilityEnd;

    // Qualquer mudança de vinculamento
    cardAttachabilityEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-end-any', target, handler, config )
    };

    // Mudança de vinculante
    cardAttachabilityEnd.attacher = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-end-attacher', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-end-attacher', target, handler, config )
    };

    // Mudança para entrada em vinculante
    cardAttachabilityEnd.attacherIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-end-attacher-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-end-attacher-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-attachability-end-attacher-in', 'card-attachability-end-attacher', 'card-attachability-end-any' );
      }
    };

    // Mudança para saída de vinculante
    cardAttachabilityEnd.attacherOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-end-attacher-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-end-attacher-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-attachability-end-attacher-out', 'card-attachability-end-attacher', 'card-attachability-end-any' );
      }
    };

    // Mudança de vinculado
    cardAttachabilityEnd.attachment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-end-attachment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-end-attachment', target, handler, config )
    };

    // Mudança para entrada de vinculado
    cardAttachabilityEnd.attachmentIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-end-attachment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-end-attachment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-attachability-end-attachment-in', 'card-attachability-end-attachment', 'card-attachability-end-any'
        );
      }
    };

    // Mudança para saída de vinculado
    cardAttachabilityEnd.attachmentOut = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-attachability-end-attachment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-attachability-end-attachment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'card-attachability-end-attachment-out', 'card-attachability-end-attachment', 'card-attachability-end-any'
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

    // Mudança para estado usado
    cardUseStart.useIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-start-use-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-start-use-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-use-start-use-in', 'card-use-start-any' );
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
        return events.emitEvents( target, eventData, 'card-use-start-use-out', 'card-use-start-any' );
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

    // Mudança para estado usado
    cardUseEnd.useIn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'card-use-end-use-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'card-use-end-use-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'card-use-end-use-in', 'card-use-end-any' );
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
        return events.emitEvents( target, eventData, 'card-use-end-use-out', 'card-use-end-any' );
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

  // Atribuição de propriedades de 'flowProgressStart'
  flowProgressStart: {
    // Identificadores
    let flowProgressStart = events.flowProgressStart;

    // Qualquer progressão de fluxo
    flowProgressStart.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-any', target, handler, config )
    };

    // Para rodadas
    flowProgressStart.round = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-round', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-round', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-progress-start-round', 'flow-progress-start-any' );
      }
    };

    // Para fases
    flowProgressStart.phase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-phase', target, handler, config )
    };

    // Para fases do preparo
    flowProgressStart.setupPhase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-setup-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-setup-phase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-setup-phase', 'flow-progress-start-phase', 'flow-progress-start-any'
        );
      }
    };

    // Para fases da batalha
    flowProgressStart.battlePhase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-battle-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-battle-phase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-battle-phase', 'flow-progress-start-phase', 'flow-progress-start-any'
        );
      }
    };

    // Para etapas
    flowProgressStart.step = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-step', target, handler, config )
    };

    // Para etapas do arranjo
    flowProgressStart.arrangementStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-arrangement-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-arrangement-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-arrangement-step', 'flow-progress-start-step', 'flow-progress-start-any'
        );
      }
    };

    // Para etapas da mobilização
    flowProgressStart.deploymentStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-deployment-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-deployment-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-deployment-step', 'flow-progress-start-step', 'flow-progress-start-any'
        );
      }
    };

    // Para etapas da alocação
    flowProgressStart.allocationStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-allocation-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-allocation-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-allocation-step', 'flow-progress-start-step', 'flow-progress-start-any'
        );
      }
    };

    // Para etapas da batalha
    flowProgressStart.battleStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-battle-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-battle-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-battle-step', 'flow-progress-start-step', 'flow-progress-start-any'
        );
      }
    };

    // Para turnos
    flowProgressStart.turn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-turn', target, handler, config )
    };

    // Para turnos do preparo
    flowProgressStart.setupTurn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-setup-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-setup-turn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-setup-turn', 'flow-progress-start-turn', 'flow-progress-start-any'
        );
      }
    };

    // Para turnos da batalha
    flowProgressStart.battleTurn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-battle-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-battle-turn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-battle-turn', 'flow-progress-start-turn',  'flow-progress-start-any'
        );
      }
    };

    // Para paridades
    flowProgressStart.parity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-parity', target, handler, config )
    };

    // Para paridades ímpares
    flowProgressStart.oddParity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-odd-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-odd-parity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-odd-parity', 'flow-progress-start-parity', 'flow-progress-start-any'
        );
      }
    };

    // Para paridades pares
    flowProgressStart.evenParity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-even-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-even-parity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-even-parity', 'flow-progress-start-parity', 'flow-progress-start-any'
        );
      }
    };

    // Para períodos
    flowProgressStart.period = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-period', target, handler, config )
    };

    // Para períodos intersticiais
    flowProgressStart.breakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-break-period', target, handler, config )
    };

    // Para períodos de pré-combates
    flowProgressStart.precombatBreakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-precombat-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-precombat-break-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-precombat-break-period', 'flow-progress-start-break-period', 'flow-progress-start-period',
          'flow-progress-start-any'
        );
      }
    };

    // Para períodos de pós-combates
    flowProgressStart.postcombatBreakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-postcombat-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-postcombat-break-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-postcombat-break-period', 'flow-progress-start-break-period', 'flow-progress-start-period',
          'flow-progress-start-any'
        );
      }
    };

    // Para períodos de combates
    flowProgressStart.combatPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-combat-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-combat-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-combat-period', 'flow-progress-start-period', 'flow-progress-start-any'
        );
      }
    };

    // Para períodos de remobilizações
    flowProgressStart.redeploymentPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-redeployment-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-redeployment-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-redeployment-period', 'flow-progress-start-period', 'flow-progress-start-any'
        );
      }
    };

    // Para blocos
    flowProgressStart.block = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-block', target, handler, config )
    };

    // Para blocos de períodos intersticiais
    flowProgressStart.breakBlock = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-break-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-break-block', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-break-block', 'flow-progress-start-block', 'flow-progress-start-any'
        );
      }
    };

    // Para blocos de combates
    flowProgressStart.combatBlock = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-combat-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-combat-block', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-combat-block', 'flow-progress-start-block', 'flow-progress-start-any'
        );
      }
    };

    // Para segmentos
    flowProgressStart.segment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-segment', target, handler, config )
    };

    // Para segmentos de períodos intersticiais
    flowProgressStart.breakSegment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-break-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-break-segment', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-break-segment', 'flow-progress-start-segment', 'flow-progress-start-any'
        );
      }
    };

    // Para segmentos de combates
    flowProgressStart.combatSegment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-start-combat-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-start-combat-segment', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-start-combat-segment', 'flow-progress-start-segment', 'flow-progress-start-any'
        );
      }
    };
  }

  // Atribuição de propriedades de 'flowProgressEnd'
  flowProgressEnd: {
    // Identificadores
    let flowProgressEnd = events.flowProgressEnd;

    // Qualquer progressão de fluxo
    flowProgressEnd.any = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-any', target, handler, config )
    };

    // Para rodadas
    flowProgressEnd.round = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-round', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-round', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents( target, eventData, 'flow-progress-end-round', 'flow-progress-end-any' );
      }
    };

    // Para fases
    flowProgressEnd.phase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-phase', target, handler, config )
    };

    // Para fases do preparo
    flowProgressEnd.setupPhase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-setup-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-setup-phase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-setup-phase', 'flow-progress-end-phase', 'flow-progress-end-any'
        );
      }
    };

    // Para fases da batalha
    flowProgressEnd.battlePhase = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-battle-phase', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-battle-phase', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-battle-phase', 'flow-progress-end-phase', 'flow-progress-end-any'
        );
      }
    };

    // Para etapas
    flowProgressEnd.step = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-step', target, handler, config )
    };

    // Para etapas do arranjo
    flowProgressEnd.arrangementStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-arrangement-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-arrangement-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-arrangement-step', 'flow-progress-end-step', 'flow-progress-end-any'
        );
      }
    };

    // Para etapas da mobilização
    flowProgressEnd.deploymentStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-deployment-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-deployment-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-deployment-step', 'flow-progress-end-step', 'flow-progress-end-any'
        );
      }
    };

    // Para etapas da alocação
    flowProgressEnd.allocationStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-allocation-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-allocation-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-allocation-step', 'flow-progress-end-step', 'flow-progress-end-any'
        );
      }
    };

    // Para etapas da batalha
    flowProgressEnd.battleStep = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-battle-step', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-battle-step', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-battle-step', 'flow-progress-end-step', 'flow-progress-end-any'
        );
      }
    };

    // Para turnos
    flowProgressEnd.turn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-turn', target, handler, config )
    };

    // Para turnos do preparo
    flowProgressEnd.setupTurn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-setup-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-setup-turn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-setup-turn', 'flow-progress-end-turn', 'flow-progress-end-any'
        );
      }
    };

    // Para turnos da batalha
    flowProgressEnd.battleTurn = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-battle-turn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-battle-turn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-battle-turn', 'flow-progress-end-turn',  'flow-progress-end-any'
        );
      }
    };

    // Para paridades
    flowProgressEnd.parity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-parity', target, handler, config )
    };

    // Para paridades ímpares
    flowProgressEnd.oddParity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-odd-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-odd-parity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-odd-parity', 'flow-progress-end-parity', 'flow-progress-end-any'
        );
      }
    };

    // Para paridades pares
    flowProgressEnd.evenParity = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-even-parity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-even-parity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-even-parity', 'flow-progress-end-parity', 'flow-progress-end-any'
        );
      }
    };

    // Para períodos
    flowProgressEnd.period = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-period', target, handler, config )
    };

    // Para períodos intersticiais
    flowProgressEnd.breakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-break-period', target, handler, config )
    };

    // Para períodos de pré-combates
    flowProgressEnd.precombatBreakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-precombat-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-precombat-break-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-precombat-break-period', 'flow-progress-end-break-period', 'flow-progress-end-period', 'flow-progress-end-any'
        );
      }
    };

    // Para períodos de pós-combates
    flowProgressEnd.postcombatBreakPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-postcombat-break-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-postcombat-break-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-postcombat-break-period', 'flow-progress-end-break-period', 'flow-progress-end-period', 'flow-progress-end-any'
        );
      }
    };

    // Para períodos de combates
    flowProgressEnd.combatPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-combat-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-combat-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-combat-period', 'flow-progress-end-period', 'flow-progress-end-any'
        );
      }
    };

    // Para períodos de remobilizações
    flowProgressEnd.redeploymentPeriod = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-redeployment-period', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-redeployment-period', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-redeployment-period', 'flow-progress-end-period', 'flow-progress-end-any'
        );
      }
    };

    // Para blocos
    flowProgressEnd.block = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-block', target, handler, config )
    };

    // Para blocos de períodos intersticiais
    flowProgressEnd.breakBlock = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-break-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-break-block', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-break-block', 'flow-progress-end-block', 'flow-progress-end-any'
        );
      }
    };

    // Para blocos de combates
    flowProgressEnd.combatBlock = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-combat-block', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-combat-block', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-combat-block', 'flow-progress-end-block', 'flow-progress-end-any'
        );
      }
    };

    // Para segmentos
    flowProgressEnd.segment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-segment', target, handler, config )
    };

    // Para segmentos de períodos intersticiais
    flowProgressEnd.breakSegment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-break-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-break-segment', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-break-segment', 'flow-progress-end-segment', 'flow-progress-end-any'
        );
      }
    };

    // Para segmentos de combates
    flowProgressEnd.combatSegment = {
      // Adiciona evento
      add: ( target, handler, config ) => events.addEvent( 'flow-progress-end-combat-segment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => events.removeEvent( 'flow-progress-end-combat-segment', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return events.emitEvents(
          target, eventData, 'flow-progress-end-combat-segment', 'flow-progress-end-segment', 'flow-progress-end-any'
        );
      }
    };
  }
}
