// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const PhysicalBeing = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment )
    m.oAssert( [ m.Salamander, m.Swarm ].some( constructor => this instanceof constructor ) || [ 'small', 'medium', 'large' ].includes( typeset.size ) );

  // Superconstrutor
  m.Being.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  PhysicalBeing.init = function ( physicalBeing ) {
    // Chama 'init' ascendente
    m.Being.init( physicalBeing );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( physicalBeing instanceof PhysicalBeing );

    // Atribuição de propriedades iniciais

    /// Indica se ente está levitado
    physicalBeing.isLevitated = false;

    // Atribuição de propriedades de 'content.typeset'
    let typeset = physicalBeing.content.typeset;

    /// Ambiente
    typeset.environment = 'physical';

    /// Tamanho
    typeset.size = '';
  }
}

/// Propriedades do protótipo
PhysicalBeing.prototype = Object.create( m.Being.prototype, {
  // Construtor
  constructor: { value: PhysicalBeing }
} );
