// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const events = {};

/// Propriedades iniciais
Object.defineProperties( events, {
  // Para mudanças no estado de cartas
  cardChange: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'cardChange'
Object.defineProperties( events.cardChange, {
  // Mudança de atividade
  activity: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-activity', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-activity', handler )
    },
    enumerable: true
  },
  // Mudança para estado ativo
  active: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-activity-active', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-activity-active', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-activity-active', 'card-change-activity' )
    },
    enumerable: true
  },
  // Mudança para estado inativo
  inactive: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-activity-inactive', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-activity-inactive', handler )
    },
    enumerable: true
  },
  // Mudança para estado suspenso
  suspended: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-activity-suspended', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-activity-suspended', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-activity-suspended', 'card-change-activity-inactive', 'card-change-activity' )
    },
    enumerable: true
  },
  // Mudança para estado afastado
  withdrawn: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-activity-withdrawn', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-activity-withdrawn', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-activity-withdrawn', 'card-change-activity-inactive', 'card-change-activity' )
    },
    enumerable: true
  },
  // Mudança para estado findado
  ended: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-activity-ended', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-activity-ended', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-activity-ended', 'card-change-activity-inactive', 'card-change-activity' )
    },
    enumerable: true
  },
  // Mudança de conteúdo
  content: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-content', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-content', handler )
    },
    enumerable: true
  },
  // Mudança de atributos
  attribute: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attribute', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attribute', handler )
    },
    enumerable: true
  },
  // Mudança de vida
  health: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attribute-health', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attribute-health', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attribute-health', 'card-change-attribute', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de iniciativa
  initiative: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attribute-initiative', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attribute-initiative', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attribute-initiative', 'card-change-attribute', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de vigor
  stamina: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attribute-stamina', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attribute-stamina', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attribute-stamina', 'card-change-attribute', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de agilidade
  agility: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attribute-agility', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attribute-agility', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attribute-agility', 'card-change-attribute', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de vontade
  will: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attribute-will', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attribute-will', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attribute-will', 'card-change-attribute', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de mana
  mana: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-mana', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-mana', handler )
    },
    enumerable: true
  },
  // Mudança de mana em Metoth
  manaMetoth: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-mana-metoth', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-mana-metoth', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-mana-metoth', 'card-change-mana', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de mana em Enoth
  manaEnoth: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-mana-enoth', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-mana-enoth', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-mana-enoth', 'card-change-mana', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de mana em Powth
  manaPowth: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-mana-powth', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-mana-powth', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-mana-powth', 'card-change-mana', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de mana em Voth
  manaVoth: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-mana-voth', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-mana-voth', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-mana-voth', 'card-change-mana', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de mana em Faoth
  manaFaoth: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-mana-faoth', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-mana-faoth', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-mana-faoth', 'card-change-mana', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de resistências
  resistance: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-resistance', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-resistance', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-resistance', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de vinculante
  attacher: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attacher', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attacher', handler )
    },
    enumerable: true
  },
  // Ganho de vinculante
  attacherIn: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attacher-in', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attacher-in', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attacher-in', 'card-change-attacher', 'card-change-content' )
    },
    enumerable: true
  },
  // Saída de vinculante
  attacherOut: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attacher-out', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attacher-out', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attacher-out', 'card-change-attacher', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de vinculado
  attachment: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attachment', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attachment', handler )
    },
    enumerable: true
  },
  // Ganho de vinculado
  attachmentIn: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attachment-in', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attachment-in', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attachment-in', 'card-change-attachment', 'card-change-content' )
    },
    enumerable: true
  },
  // Saída de vinculado
  attachmentOut: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attachment-out', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attachment-out', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-attachment-out', 'card-change-attachment', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de equipamento
  equipment: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-equipment', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-equipment', handler )
    },
    enumerable: true
  },
  // Ganho de equipamento
  equipmentIn: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-equipment-in', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-equipment-in', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-equipment-in', 'card-change-equipment', 'card-change-content' )
    },
    enumerable: true
  },
  // Saída de equipamento
  equipmentOut: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-equipment-out', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-equipment-out', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-equipment-out', 'card-change-equipment', 'card-change-content' )
    },
    enumerable: true
  },
  // Mudança de uso
  use: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-use', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-use', handler )
    },
    enumerable: true
  },
  // Mudança de uso para estado usado
  useIn: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-use-in', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-use-in', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-use-in', 'card-change-use' )
    },
    enumerable: true
  },
  // Mudança de uso para estado desusado
  useOut: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-use-out', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-use-out', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-use-out', 'card-change-use' )
    },
    enumerable: true
  },
  // Mudança de casa
  slot: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-slot', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-slot', handler )
    },
    enumerable: true
  },
  // Mudança de posicionamento em rol
  poolSlot: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-pool-slot', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-pool-slot', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-pool-slot', 'card-change-slot' )
    },
    enumerable: true
  },
  // Mudança de posicionamento no campo
  fieldSlot: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-field-slot', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-field-slot', handler ),
      emit: ( target, contextData ) => emitEvents( target, contextData, 'card-change-field-slot', 'card-change-slot' )
    },
    enumerable: true
  }
} );


// Funções

/// Emissão de eventos
function emitEvents( target, contextData, ...eventNames ) {
  // Identificadores
  var triggerEvent = eventNames[0];

  // Emite eventos passados
  for( let eventName of eventNames ) target.emit( eventName, { triggerEvent: triggerEvent, contextData: contextData } );
}
