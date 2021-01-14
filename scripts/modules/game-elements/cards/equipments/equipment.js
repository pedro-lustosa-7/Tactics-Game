// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Equipment = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'weapon', 'armor', 'gear' ].includes( typeset.usage ) );
    m.oAssert( [ 'small', 'medium', 'large' ].includes( typeset.size ) );
    m.oAssert( [ 'light', 'medium', 'heavy' ].includes( typeset.weight ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = content.displayEquipment();

  // Superconstrutor
  m.Card.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Vinculatividade
  this.attacherType = 'equipment';
}

/// Propriedades do protótipo
Object.oCreate( Equipment, m.Card );

/// Propriedades de 'content'
Object.defineProperties( Equipment.prototype.content, {
  // Exibe raça do ente em formato para renderização
  displayEquipment: {
    value: function () {
      switch( this.typeset.usage ) {
        case 'weapon':
          return 'Arma';
        case 'armor':
          return 'Armadura';
        case 'gear':
          return 'Apetrecho';
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset'
Object.defineProperties( Equipment.prototype.content.typeset, {
  // Uso
  usage: {
    value: '', writable: true, enumerable: true
  },
  // Tamanho
  size: {
    value: '', writable: true, enumerable: true
  },
  // Peso
  weight: {
    value: '', writable: true, enumerable: true
  },
  // Ambiente
  environment: {
    value: 'physical', writable: true, enumerable: true
  },
  // Ativação
  activation: {
    value: 'equippable', writable: true, enumerable: true
  },
  // Raridade
  rarity: {
    value: 'common', writable: true, enumerable: true
  }
} );

/// Propriedades de 'content.stats'
Object.defineProperties( Equipment.prototype.content.stats, {
  // Efetividade
  effectivity: {
    value: {}, writable: true, enumerable: true
  }
} );
