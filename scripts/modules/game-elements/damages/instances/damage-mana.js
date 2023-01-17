// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DamageMana = function ( config = {} ) {
  // Iniciação de propriedades
  DamageMana.init( this );

  // Superconstrutor
  m.GameDamage.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  DamageMana.init = function ( damage ) {
    // Chama 'init' ascendente
    m.GameDamage.init( damage );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( damage instanceof DamageMana );

    // Atribuição de propriedades iniciais

    /// Nome
    damage.name = 'damage-mana';

    /// Tipo de dano
    damage.type = 'elemental';
  }
}

/// Propriedades do protótipo
DamageMana.prototype = Object.create( m.GameDamage.prototype, {
  // Construtor
  constructor: { value: DamageMana }
} );
