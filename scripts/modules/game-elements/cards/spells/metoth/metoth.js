// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Metoth = function ( config = {} ) {
  // Superconstrutor
  m.Spell.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Metoth.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Spell.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof Metoth );

    // Atribuição de propriedades de 'content.typeset'
    let typeset = spell.content.typeset;

    /// Senda
    typeset.path = 'metoth';
  }
}

/// Propriedades do protótipo
Metoth.prototype = Object.create( m.Spell.prototype, {
  // Construtor
  constructor: { value: Metoth }
} );
