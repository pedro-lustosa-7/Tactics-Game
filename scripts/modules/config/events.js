// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const events = {};

/// Propriedades iniciais
Object.defineProperties( events, {
  // Para interações entre cadeia de ouvintes de dado evento e seu emissor
  current: {
    value: {
      // Indica se evento está impedido de prosseguir
      isPrevented: false,
      // Indica se evento prosseguirá, mas com ajustes
      isAdjusted: false
    },
    writable: true, enumerable: true
  },
  // Para início de mudanças de telas
  screenChangeStart: {
    value: {}, enumerable: true
  },
  // Para fim de mudanças de telas
  screenChangeEnd: {
    value: {}, enumerable: true
  },
  // Para início de mudanças no conteúdo de cartas
  cardContentStart: {
    value: {}, enumerable: true
  },
  // Para fim de mudanças no conteúdo de cartas
  cardContentEnd: {
    value: {}, enumerable: true
  },
  // Para início de mudanças na atividade de cartas
  cardActivityStart: {
    value: {}, enumerable: true
  },
  // Para fim de mudanças na atividade de cartas
  cardActivityEnd: {
    value: {}, enumerable: true
  },
  // Para início de mudanças no vinculamento de cartas
  cardAttachabilityStart: {
    value: {}, enumerable: true
  },
  // Para fim de mudanças no vinculamento de cartas
  cardAttachabilityEnd: {
    value: {}, enumerable: true
  },
  // Para início de mudanças no uso de cartas
  cardUseStart: {
    value: {}, enumerable: true
  },
  // Para fim de mudanças no uso de cartas
  cardUseEnd: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'screenChangeStart'
Object.defineProperties( events.screenChangeStart, {
  // Qualquer mudança de tela
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'screen-change-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'screen-change-start-any', target, handler, config )
    },
    enumerable: true
  },
  // Entrada da tela
  enter: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'screen-change-start-enter', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'screen-change-start-enter', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'screen-change-start-enter', 'screen-change-start-any' );
      }
    },
    enumerable: true
  },
  // Saída da tela
  leave: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'screen-change-start-leave', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'screen-change-start-leave', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'screen-change-start-leave', 'screen-change-start-any' );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'screenChangeEnd'
Object.defineProperties( events.screenChangeEnd, {
  // Qualquer mudança de tela
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'screen-change-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'screen-change-end-any', target, handler, config )
    },
    enumerable: true
  },
  // Entrada da tela
  enter: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'screen-change-end-enter', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'screen-change-end-enter', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'screen-change-end-enter', 'screen-change-end-any' );
      }
    },
    enumerable: true
  },
  // Saída da tela
  leave: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'screen-change-end-leave', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'screen-change-end-leave', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'screen-change-end-leave', 'screen-change-end-any' );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'cardContentStart'
Object.defineProperties( events.cardContentStart, {
  // Qualquer mudança de conteúdo
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-any', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de atributo
  attribute: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-attribute', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-attribute', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de vida
  health: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-health', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-health', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-health', 'card-content-start-attribute', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de iniciativa
  initiative: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-initiative', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-initiative', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-initiative', 'card-content-start-attribute', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de vigor
  stamina: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-stamina', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-stamina', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-stamina', 'card-content-start-attribute', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de agilidade
  agility: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-agility', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-agility', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-agility', 'card-content-start-attribute', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de vontade
  will: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-will', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-will', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-will', 'card-content-start-attribute', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de energia
  energy: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-energy', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-energy', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-energy', 'card-content-start-attribute', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de poder
  power: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-power', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-power', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-power', 'card-content-start-attribute', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana
  mana: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-mana', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-mana', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de mana de Metoth
  manaMetoth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-mana-metoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-mana-metoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-mana-metoth', 'card-content-start-mana', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana de Enoth
  manaEnoth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-mana-enoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-mana-enoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-mana-enoth', 'card-content-start-mana', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana de Powth
  manaPowth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-mana-powth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-mana-powth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-mana-powth', 'card-content-start-mana', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana de Voth
  manaVoth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-mana-voth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-mana-voth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-mana-voth', 'card-content-start-mana', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana de Faoth
  manaFaoth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-mana-faoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-mana-faoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-mana-faoth', 'card-content-start-mana', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de efetividade
  effectivity: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-effectivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-effectivity', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de manobra
  maneuver: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-maneuver', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-maneuver', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-maneuver', 'card-content-start-effectivity', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de condutividade
  conductivity: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-conductivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-conductivity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-conductivity', 'card-content-start-effectivity', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de resistência
  resistance: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-resistance', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-resistance', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-resistance', 'card-content-start-effectivity', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de equipamento
  equipment: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-equipment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-equipment', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para entrada de equipamento
  equipmentIn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-equipment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-equipment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-equipment-in', 'card-content-start-equipment', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança para saída de equipamento
  equipmentOut: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-start-equipment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-start-equipment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-start-equipment-out', 'card-content-start-equipment', 'card-content-start-any' );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'cardContentEnd'
Object.defineProperties( events.cardContentEnd, {
  // Qualquer mudança de conteúdo
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-any', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de atributo
  attribute: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-attribute', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-attribute', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de vida
  health: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-health', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-health', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-health', 'card-content-end-attribute', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de iniciativa
  initiative: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-initiative', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-initiative', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-initiative', 'card-content-end-attribute', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de vigor
  stamina: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-stamina', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-stamina', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-stamina', 'card-content-end-attribute', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de agilidade
  agility: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-agility', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-agility', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-agility', 'card-content-end-attribute', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de vontade
  will: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-will', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-will', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-will', 'card-content-end-attribute', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de energia
  energy: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-energy', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-energy', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-energy', 'card-content-end-attribute', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de poder
  power: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-power', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-power', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-power', 'card-content-end-attribute', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana
  mana: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-mana', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-mana', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de mana de Metoth
  manaMetoth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-mana-metoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-mana-metoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-mana-metoth', 'card-content-end-mana', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana de Enoth
  manaEnoth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-mana-enoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-mana-enoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-mana-enoth', 'card-content-end-mana', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana de Powth
  manaPowth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-mana-powth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-mana-powth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-mana-powth', 'card-content-end-mana', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana de Voth
  manaVoth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-mana-voth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-mana-voth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-mana-voth', 'card-content-end-mana', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de mana de Faoth
  manaFaoth: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-mana-faoth', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-mana-faoth', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-mana-faoth', 'card-content-end-mana', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de efetividade
  effectivity: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-effectivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-effectivity', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de manobra
  maneuver: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-maneuver', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-maneuver', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-maneuver', 'card-content-end-effectivity', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de condutividade
  conductivity: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-conductivity', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-conductivity', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-conductivity', 'card-content-end-effectivity', 'card-content-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de resistência
  resistance: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-resistance', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-resistance', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-resistance', 'card-content-end-effectivity', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de equipamento
  equipment: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-equipment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-equipment', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para entrada de equipamento
  equipmentIn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-equipment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-equipment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-equipment-in', 'card-content-end-equipment', 'card-content-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança para saída de equipamento
  equipmentOut: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-content-end-equipment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-content-end-equipment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-content-end-equipment-out', 'card-content-end-equipment', 'card-content-end-any' );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'cardActivityStart'
Object.defineProperties( events.cardActivityStart, {
  // Qualquer mudança de atividade
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-start-any', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para estado ativo
  active: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-start-active', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-start-active', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-activity-start-active', 'card-activity-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado inativo
  inactive: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-start-inactive', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-start-inactive', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para estado suspenso
  suspended: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-start-suspended', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-start-suspended', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-activity-start-suspended', 'card-activity-start-inactive', 'card-activity-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado removido
  removed: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-start-removed', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-start-removed', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para estado afastado
  withdrawn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-start-withdrawn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-start-withdrawn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents(
          target, eventData, 'card-activity-start-withdrawn', 'card-activity-start-removed', 'card-activity-start-inactive', 'card-activity-start-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para estado findado
  ended: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-start-ended', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-start-ended', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents(
          target, eventData, 'card-activity-start-ended', 'card-activity-start-removed', 'card-activity-start-inactive', 'card-activity-start-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para estado alheio
  unlinked: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-start-unlinked', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-start-unlinked', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-activity-start-unlinked', 'card-activity-start-any' );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'cardActivityEnd'
Object.defineProperties( events.cardActivityEnd, {
  // Qualquer mudança de atividade
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-end-any', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para estado ativo
  active: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-end-active', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-end-active', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-activity-end-active', 'card-activity-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado inativo
  inactive: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-end-inactive', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-end-inactive', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para estado suspenso
  suspended: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-end-suspended', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-end-suspended', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-activity-end-suspended', 'card-activity-end-inactive', 'card-activity-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado removido
  removed: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-end-removed', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-end-removed', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para estado afastado
  withdrawn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-end-withdrawn', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-end-withdrawn', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents(
          target, eventData, 'card-activity-end-withdrawn', 'card-activity-end-removed', 'card-activity-end-inactive', 'card-activity-end-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para estado findado
  ended: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-end-ended', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-end-ended', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents(
          target, eventData, 'card-activity-end-ended', 'card-activity-end-removed', 'card-activity-end-inactive', 'card-activity-end-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para estado alheio
  unlinked: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-activity-end-unlinked', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-activity-end-unlinked', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-activity-end-unlinked', 'card-activity-end-any' );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'cardAttachabilityStart'
Object.defineProperties( events.cardAttachabilityStart, {
  // Qualquer mudança de vinculamento
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-start-any', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de vinculante
  attacher: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-start-attacher', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-start-attacher', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para entrada em vinculante
  attacherIn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-start-attacher-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-start-attacher-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-attachability-start-attacher-in', 'card-attachability-start-attacher', 'card-attachability-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança para saída de vinculante
  attacherOut: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-start-attacher-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-start-attacher-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-attachability-start-attacher-out', 'card-attachability-start-attacher', 'card-attachability-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança de vinculado
  attachment: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-start-attachment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-start-attachment', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para entrada de vinculado
  attachmentIn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-start-attachment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-start-attachment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents(
          target, eventData, 'card-attachability-start-attachment-in', 'card-attachability-start-attachment', 'card-attachability-start-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para saída de vinculado
  attachmentOut: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-start-attachment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-start-attachment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents(
          target, eventData, 'card-attachability-start-attachment-out', 'card-attachability-start-attachment', 'card-attachability-start-any'
        );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'cardAttachabilityEnd'
Object.defineProperties( events.cardAttachabilityEnd, {
  // Qualquer mudança de vinculamento
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-end-any', target, handler, config )
    },
    enumerable: true
  },
  // Mudança de vinculante
  attacher: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-end-attacher', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-end-attacher', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para entrada em vinculante
  attacherIn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-end-attacher-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-end-attacher-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-attachability-end-attacher-in', 'card-attachability-end-attacher', 'card-attachability-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança para saída de vinculante
  attacherOut: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-end-attacher-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-end-attacher-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-attachability-end-attacher-out', 'card-attachability-end-attacher', 'card-attachability-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança de vinculado
  attachment: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-end-attachment', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-end-attachment', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para entrada de vinculado
  attachmentIn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-end-attachment-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-end-attachment-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents(
          target, eventData, 'card-attachability-end-attachment-in', 'card-attachability-end-attachment', 'card-attachability-end-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para saída de vinculado
  attachmentOut: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-attachability-end-attachment-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-attachability-end-attachment-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents(
          target, eventData, 'card-attachability-end-attachment-out', 'card-attachability-end-attachment', 'card-attachability-end-any'
        );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'cardUseStart'
Object.defineProperties( events.cardUseStart, {
  // Qualquer mudança de uso
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-use-start-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-use-start-any', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para estado usado
  useIn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-use-start-use-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-use-start-use-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-use-start-use-in', 'card-use-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado desusado
  useOut: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-use-start-use-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-use-start-use-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-use-start-use-out', 'card-use-start-any' );
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'cardUseEnd'
Object.defineProperties( events.cardUseEnd, {
  // Qualquer mudança de uso
  any: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-use-end-any', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-use-end-any', target, handler, config )
    },
    enumerable: true
  },
  // Mudança para estado usado
  useIn: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-use-end-use-in', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-use-end-use-in', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-use-end-use-in', 'card-use-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado desusado
  useOut: {
    value: {
      // Adiciona evento
      add: ( target, handler, config ) => addEvent( 'card-use-end-use-out', target, handler, config ),
      // Remove evento
      remove: ( target, handler, config ) => removeEvent( 'card-use-end-use-out', target, handler, config ),
      // Emite evento
      emit: function ( target, eventData = {} ) {
        return emitEvents( target, eventData, 'card-use-end-use-out', 'card-use-end-any' );
      }
    },
    enumerable: true
  }
} );

// Funções

/// Adiciona evento
function addEvent( eventName, target, handler, config = {} ) {
  // Identificadores
  var method = config.once ? 'once' : 'addListener';

  // Adição do evento
  return config.context ?
    target[ method ]( eventName, handler, config.context ) :
    target[ method ]( eventName, handler );
}

/// Remove evento
function removeEvent( eventName, target, handler, config = {} ) {
  // Remoção do evento
  return config.context ?
    target.removeListener( eventName, handler, config.context ) :
    target.removeListener( eventName, handler );
}

/// Emite eventos
function emitEvents( target, eventData, ...eventNames ) {
  // Identificadores
  var offset = [ '-start-', '-end-' ].find( value => eventNames[0].includes( value ) );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( typeof eventData == 'object' );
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
