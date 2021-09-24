// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const events = {};

/// Propriedades iniciais
Object.defineProperties( events, {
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
  // Para início de mudanças no uso de cartas
  cardUseStart: {
    value: {}, enumerable: true
  },
  // Para fim de mudanças no uso de cartas
  cardUseEnd: {
    value: {}, enumerable: true
  }
} );

/// Propriedades de 'cardContentStart'
Object.defineProperties( events.cardContentStart, {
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
  }
} );

/// Propriedades de 'cardContentEnd'
Object.defineProperties( events.cardContentEnd, {

} );

/// Propriedades de 'cardActivityStart'
Object.defineProperties( events.cardActivityStart, {
  // Qualquer mudança de atividade
  any: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-start-any', handler, config.context ) :
          target[ method ]( 'card-activity-start-any', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-start-any', handler, config.context ) :
          target.removeListener( 'card-activity-start-any', handler );
      }
    },
    enumerable: true
  },
  // Mudança para estado ativo
  active: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-start-active', handler, config.context ) :
          target[ method ]( 'card-activity-start-active', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-start-active', handler, config.context ) :
          target.removeListener( 'card-activity-start-active', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents( target, contextData, 'card-activity-start-active', 'card-activity-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado inativo
  inactive: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-start-inactive', handler, config.context ) :
          target[ method ]( 'card-activity-start-inactive', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-start-inactive', handler, config.context ) :
          target.removeListener( 'card-activity-start-inactive', handler );
      }
    },
    enumerable: true
  },
  // Mudança para estado suspenso
  suspended: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-start-suspended', handler, config.context ) :
          target[ method ]( 'card-activity-start-suspended', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-start-suspended', handler, config.context ) :
          target.removeListener( 'card-activity-start-suspended', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents( target, contextData, 'card-activity-start-suspended', 'card-activity-start-inactive', 'card-activity-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado removido
  removed: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-start-removed', handler, config.context ) :
          target[ method ]( 'card-activity-start-removed', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-start-removed', handler, config.context ) :
          target.removeListener( 'card-activity-start-removed', handler );
      }
    },
    enumerable: true
  },
  // Mudança para estado afastado
  withdrawn: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-start-withdrawn', handler, config.context ) :
          target[ method ]( 'card-activity-start-withdrawn', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-start-withdrawn', handler, config.context ) :
          target.removeListener( 'card-activity-start-withdrawn', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents(
          target, contextData, 'card-activity-start-withdrawn', 'card-activity-start-removed', 'card-activity-start-inactive', 'card-activity-start-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para estado findado
  ended: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-start-ended', handler, config.context ) :
          target[ method ]( 'card-activity-start-ended', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-start-ended', handler, config.context ) :
          target.removeListener( 'card-activity-start-ended', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents(
          target, contextData, 'card-activity-start-ended', 'card-activity-start-removed', 'card-activity-start-inactive', 'card-activity-start-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para estado alheio
  unlinked: {
    // Adiciona evento
    add: function ( target, handler, config ) {
      // Identificadores
      var method = config.once ? 'once' : 'addListener';

      // Adição do evento
      return config.context ?
        target[ method ]( 'card-activity-start-unlinked', handler, config.context ) :
        target[ method ]( 'card-activity-start-unlinked', handler );
    },
    // Remove evento
    remove: function ( target, handler, config ) {
      // Remoção do evento
      return config.context ?
        target.removeListener( 'card-activity-start-unlinked', handler, config.context ) :
        target.removeListener( 'card-activity-start-unlinked', handler );
    },
    // Emite evento
    emit: function ( target, contextData ) {
      return emitEvents( target, contextData, 'card-activity-start-unlinked', 'card-activity-start-any' );
    }
  }
} );

/// Propriedades de 'cardActivityEnd'
Object.defineProperties( events.cardActivityEnd, {
  // Qualquer mudança de atividade
  any: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-end-any', handler, config.context ) :
          target[ method ]( 'card-activity-end-any', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-end-any', handler, config.context ) :
          target.removeListener( 'card-activity-end-any', handler );
      }
    },
    enumerable: true
  },
  // Mudança para estado ativo
  active: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-end-active', handler, config.context ) :
          target[ method ]( 'card-activity-end-active', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-end-active', handler, config.context ) :
          target.removeListener( 'card-activity-end-active', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents( target, contextData, 'card-activity-end-active', 'card-activity-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado inativo
  inactive: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-end-inactive', handler, config.context ) :
          target[ method ]( 'card-activity-end-inactive', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-end-inactive', handler, config.context ) :
          target.removeListener( 'card-activity-end-inactive', handler );
      }
    },
    enumerable: true
  },
  // Mudança para estado suspenso
  suspended: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-end-suspended', handler, config.context ) :
          target[ method ]( 'card-activity-end-suspended', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-end-suspended', handler, config.context ) :
          target.removeListener( 'card-activity-end-suspended', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents( target, contextData, 'card-activity-end-suspended', 'card-activity-end-inactive', 'card-activity-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado removido
  removed: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-end-removed', handler, config.context ) :
          target[ method ]( 'card-activity-end-removed', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-end-removed', handler, config.context ) :
          target.removeListener( 'card-activity-end-removed', handler );
      }
    },
    enumerable: true
  },
  // Mudança para estado afastado
  withdrawn: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-end-withdrawn', handler, config.context ) :
          target[ method ]( 'card-activity-end-withdrawn', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-end-withdrawn', handler, config.context ) :
          target.removeListener( 'card-activity-end-withdrawn', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents(
          target, contextData, 'card-activity-end-withdrawn', 'card-activity-end-removed', 'card-activity-end-inactive', 'card-activity-end-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para estado findado
  ended: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-activity-end-ended', handler, config.context ) :
          target[ method ]( 'card-activity-end-ended', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-activity-end-ended', handler, config.context ) :
          target.removeListener( 'card-activity-end-ended', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents(
          target, contextData, 'card-activity-end-ended', 'card-activity-end-removed', 'card-activity-end-inactive', 'card-activity-end-any'
        );
      }
    },
    enumerable: true
  },
  // Mudança para estado alheio
  unlinked: {
    // Adiciona evento
    add: function ( target, handler, config ) {
      // Identificadores
      var method = config.once ? 'once' : 'addListener';

      // Adição do evento
      return config.context ?
        target[ method ]( 'card-activity-end-unlinked', handler, config.context ) :
        target[ method ]( 'card-activity-end-unlinked', handler );
    },
    // Remove evento
    remove: function ( target, handler, config ) {
      // Remoção do evento
      return config.context ?
        target.removeListener( 'card-activity-end-unlinked', handler, config.context ) :
        target.removeListener( 'card-activity-end-unlinked', handler );
    },
    // Emite evento
    emit: function ( target, contextData ) {
      return emitEvents( target, contextData, 'card-activity-end-unlinked', 'card-activity-end-any' );
    }
  }
} );

/// Propriedades de 'cardUseStart'
Object.defineProperties( events.cardUseStart, {
  // Qualquer mudança de uso
  any: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-use-start-any', handler, config.context ) :
          target[ method ]( 'card-use-start-any', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-use-start-any', handler, config.context ) :
          target.removeListener( 'card-use-start-any', handler );
      }
    },
    enumerable: true
  },
  // Mudança para estado usado
  useIn: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-use-start-use-in', handler, config.context ) :
          target[ method ]( 'card-use-start-use-in', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-use-start-use-in', handler, config.context ) :
          target.removeListener( 'card-use-start-use-in', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents( target, contextData, 'card-use-start-use-in', 'card-use-start-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado desusado
  useOut: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-use-start-use-out', handler, config.context ) :
          target[ method ]( 'card-use-start-use-out', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-use-start-use-out', handler, config.context ) :
          target.removeListener( 'card-use-start-use-out', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents( target, contextData, 'card-use-start-use-out', 'card-use-start-any' );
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
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-use-end-any', handler, config.context ) :
          target[ method ]( 'card-use-end-any', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-use-end-any', handler, config.context ) :
          target.removeListener( 'card-use-end-any', handler );
      }
    },
    enumerable: true
  },
  // Mudança para estado usado
  useIn: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-use-end-use-in', handler, config.context ) :
          target[ method ]( 'card-use-end-use-in', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-use-end-use-in', handler, config.context ) :
          target.removeListener( 'card-use-end-use-in', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents( target, contextData, 'card-use-end-use-in', 'card-use-end-any' );
      }
    },
    enumerable: true
  },
  // Mudança para estado desusado
  useOut: {
    value: {
      // Adiciona evento
      add: function ( target, handler, config ) {
        // Identificadores
        var method = config.once ? 'once' : 'addListener';

        // Adição do evento
        return config.context ?
          target[ method ]( 'card-use-end-use-out', handler, config.context ) :
          target[ method ]( 'card-use-end-use-out', handler );
      },
      // Remove evento
      remove: function ( target, handler, config ) {
        // Remoção do evento
        return config.context ?
          target.removeListener( 'card-use-end-use-out', handler, config.context ) :
          target.removeListener( 'card-use-end-use-out', handler );
      },
      // Emite evento
      emit: function ( target, contextData ) {
        return emitEvents( target, contextData, 'card-use-end-use-out', 'card-use-end-any' );
      }
    },
    enumerable: true
  }
} );

{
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
  }
}


// Funções

/// Emissão de eventos
function emitEvents( target, contextData, ...eventNames ) {
  // Identificadores
  var triggerEvent = eventNames[0];

  // Emite eventos passados
  for( let eventName of eventNames ) target.emit( eventName, { triggerEvent: triggerEvent, contextData: contextData } );
}
