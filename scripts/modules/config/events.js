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
      add: ( target, handler ) => target.addListener( 'card-change-active', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-active', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-active', 'card-change-activity' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança para estado inativo
  inactive: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-inactive', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-inactive', handler )
    },
    enumerable: true
  },
  // Mudança para estado suspenso
  suspended: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-suspended', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-suspended', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-suspended', 'card-change-inactive', 'card-change-activity' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança para estado afastado
  withdrawn: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-withdrawn', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-withdrawn', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-withdrawn', 'card-change-inactive', 'card-change-activity' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança para estado findado
  ended: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-ended', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-ended', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-ended', 'card-change-inactive', 'card-change-activity' ], ...argumentList )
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
      remove: ( target, handler ) => target.removeListener( 'card-change-attribute', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-attribute', 'card-change-content' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança de mana
  mana: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-mana', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-mana', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-mana', 'card-change-content' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança de resistências
  resistance: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-resistance', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-resistance', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-resistance', 'card-change-content' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança de vinculante
  attacher: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attacher', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attacher', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-attacher', 'card-change-content' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança de vinculado
  attachment: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-attachment', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-attachment', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-attachment', 'card-change-content' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança de uso
  usage: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-usage', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-usage', handler )
    },
    enumerable: true
  },
  // Mudança de uso para estado usado
  use: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-use', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-use', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-use', 'card-change-usage' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança de uso para estado desusado
  disuse: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-disuse', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-disuse', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-disuse', 'card-change-usage' ], ...argumentList )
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
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-pool-slot', 'card-change-slot' ], ...argumentList )
    },
    enumerable: true
  },
  // Mudança de posicionamento no campo
  fieldSlot: {
    value: {
      add: ( target, handler ) => target.addListener( 'card-change-field-slot', handler ),
      remove: ( target, handler ) => target.removeListener( 'card-change-field-slot', handler ),
      emit: ( target, ...argumentList ) => emitEvents( target, [ 'card-change-field-slot', 'card-change-slot' ], ...argumentList )
    },
    enumerable: true
  }
} );


// Funções

/// Emissão de eventos
function emitEvents( target, eventNames, ...argumentList ) {
  for( let eventName of eventNames ) target.emit( eventName, ...argumentList );
}
