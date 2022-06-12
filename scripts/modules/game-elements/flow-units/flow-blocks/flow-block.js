// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowBlock = function ( config = {} ) {
  // Iniciação de propriedades
  FlowBlock.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.name );
    m.oAssert( config.parent instanceof m.FlowPeriod );
  }

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = config.name;

  /// Nome de exibição
  this.displayName = config.parent instanceof m.CombatPeriod ?
    `${ m.languages.keywords.getFlow( this.flowType ) } ${ this.name.replace( /\D/g, '' ) }` :
    m.languages.keywords.getFlow( this.name );

  /// Evento relacionado
  this.flowEvent = config.parent instanceof m.CombatPeriod ? 'combatBlock' : 'breakBlock';

  // Superconstrutor
  m.FlowUnit.call( this, config );

  // Definição de propriedades pós-superconstrutor

  /// Estágios descendentes
  for( let i = config.segments; i; i-- )
    this.children.push( new m.FlowSegment( {
      name: `segment-${i}`, displayName: `${ m.languages.keywords.getFlow( 'segment' ) } ${i}`, parent: this
    } ) );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FlowBlock.init = function ( block ) {
    // Chama 'init' ascendente
    m.FlowUnit.init( block );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( block instanceof FlowBlock );

    // Atribuição de propriedades iniciais

    /// Tipo de fluxo
    block.flowType = 'block';
  }
}

/// Propriedades do protótipo
FlowBlock.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowBlock }
} );
