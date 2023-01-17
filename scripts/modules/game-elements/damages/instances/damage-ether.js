// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DamageEther = function ( config = {} ) {
  // Iniciação de propriedades
  DamageEther.init( this );

  // Superconstrutor
  m.GameDamage.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  DamageEther.init = function ( damage ) {
    // Chama 'init' ascendente
    m.GameDamage.init( damage );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( damage instanceof DamageEther );

    // Atribuição de propriedades iniciais

    /// Nome
    damage.name = 'damage-ether';

    /// Tipo de dano
    damage.type = 'astral';
  }
}

/// Propriedades do protótipo
DamageEther.prototype = Object.create( m.GameDamage.prototype, {
  // Construtor
  constructor: { value: DamageEther }
} );
