// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Beast = function ( config = {} ) {
  // Identificadores
  var { summoner } = config,
      { content, content: { typeset }, content: { stats } } = this,
      { attributes } = stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner?.deck instanceof m.MainDeck );
    m.oAssert( Beast.raceNames.includes( typeset.race ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Indica convocante de ente
  this.summoner = summoner;

  // Superconstrutor
  m.BioticBeing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos
    Object.oAssignByCopy( attributes.base, attributes.current );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Nomes das raças
  Beast.raceNames = [ 'bear', 'wolf', 'swarm' ];

  // Iniciação de propriedades
  Beast.init = function ( beast ) {
    // Chama 'init' ascendente
    m.BioticBeing.init( beast );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( beast instanceof Beast );

    // Atribuição de propriedades iniciais

    /// Indica se carta é uma ficha
    beast.isToken = true;

    /// Indica se ente precisa de seu convocante para permanecer ativo
    beast.isOwned = true;

    /// Indica se ente não é controlável por seu jogador
    beast.isUncontrollable = true;

    // Atribuição de propriedades de 'content'
    let content = beast.content;

    /// Subtítulo
    content.subtitle = m.languages.keywords.getAttachability( 'Beast' );
  }
}

/// Propriedades do protótipo
Beast.prototype = Object.create( m.BioticBeing.prototype, {
  // Construtor
  constructor: { value: Beast }
} );
