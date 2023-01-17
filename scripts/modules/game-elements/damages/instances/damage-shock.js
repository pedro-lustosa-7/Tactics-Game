// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DamageShock = function ( config = {} ) {
  // Iniciação de propriedades
  DamageShock.init( this );

  // Superconstrutor
  m.GameDamage.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  DamageShock.init = function ( damage ) {
    // Chama 'init' ascendente
    m.GameDamage.init( damage );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( damage instanceof DamageShock );

    // Atribuição de propriedades iniciais

    /// Nome
    damage.name = 'damage-shock';

    /// Tipo de dano
    damage.type = 'elemental';
  }
}

/// Propriedades do protótipo
DamageShock.prototype = Object.create( m.GameDamage.prototype, {
  // Construtor
  constructor: { value: DamageShock }
} );
