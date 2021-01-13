// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Equipment = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ];

  // Validação

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = 'Teste';

  //// Tipagem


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

    },
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset'
Object.defineProperties( Equipment.prototype.content.typeset, {
  // Ambiente
  environment: {
    value: 'physical', writable: true, enumerable: true
  },
  // Ativação
  activation: {
    value: 'equippable', writable: true, enumerable: true
  },
  // Vinculamento
  attachability: {
    value: [ 'humanoid' ], writable: true, enumerable: true
  },
  // Vigência
  availability: {
    value: 'static', enumerable: true
  },
  // Raridade
  rarity: {
    value: 'common', writable: true, enumerable: true
  }
} );
